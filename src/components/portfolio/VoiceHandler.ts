// Voice input/output with multi-provider fallback
// STT: Deepgram (server) → Browser SpeechRecognition (fallback)
// TTS: ElevenLabs (server) → Browser speechSynthesis (fallback)

const BASE_URL = import.meta.env.VITE_SUPABASE_URL;
const ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const HAS_SUPABASE = Boolean(BASE_URL && ANON_KEY);

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[•*#`]/g, " ")
    .replace(/\n+/g, ". ")
    .replace(/\s+/g, " ")
    .trim();
}

// ─── RECORDING ────────────────────────────────────────────────
let mediaRecorder: MediaRecorder | null = null;
let audioChunks: Blob[] = [];

export function startRecording(
  onResult: (text: string) => void,
  onEnd: () => void
): { stop: () => void } | null {
  // Without Supabase backend, use browser SpeechRecognition directly
  if (!HAS_SUPABASE) {
    return startBrowserListening(onResult, onEnd);
  }

  // Try MediaRecorder for server-side STT first
  if (navigator.mediaDevices?.getUserMedia) {
    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        audioChunks = [];
        mediaRecorder = new MediaRecorder(stream, {
          mimeType: MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
            ? "audio/webm;codecs=opus"
            : "audio/webm",
        });

        mediaRecorder.ondataavailable = (e) => {
          if (e.data.size > 0) audioChunks.push(e.data);
        };

        mediaRecorder.onstop = async () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(audioChunks, { type: "audio/webm" });
          audioChunks = [];

          if (blob.size < 100) {
            onEnd();
            return;
          }

          try {
            const text = await transcribeWithFallback(blob);
            if (text) {
              onResult(text);
            } else {
              onEnd();
            }
          } catch {
            onEnd();
          }
        };

        mediaRecorder.start();
      })
      .catch(() => {
        // Mic access denied — fall back to browser STT
        const handle = startBrowserListening(onResult, onEnd);
        if (!handle) onEnd();
      });

    return {
      stop: () => {
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          mediaRecorder.stop();
        }
      },
    };
  }

  // No MediaRecorder support — browser STT
  return startBrowserListening(onResult, onEnd);
}

// ─── SERVER STT (Deepgram with fallback) ─────────────────────
async function transcribeWithFallback(audio: Blob): Promise<string> {
  try {
    console.log("STT: sending to server (Deepgram)");
    const resp = await fetch(`${BASE_URL}/functions/v1/voice-transcribe`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${ANON_KEY}`,
        "Content-Type": audio.type || "audio/webm",
      },
      body: await audio.arrayBuffer(),
    });

    if (resp.ok) {
      const data = await resp.json();
      console.log(`STT: transcribed via ${data.provider}`);
      return data.text;
    }

    const err = await resp.json().catch(() => ({}));
    console.warn("STT: server failed, details:", err);

    if (err.fallback) {
      console.log("STT: falling back to browser SpeechRecognition");
      return await browserSTTFallback();
    }

    throw new Error(err.error || "STT failed");
  } catch (e) {
    console.warn("STT: server error, trying browser fallback:", e);
    return await browserSTTFallback();
  }
}

function browserSTTFallback(): Promise<string> {
  return new Promise((resolve, reject) => {
    const handle = startBrowserListening(
      (text) => resolve(text),
      () => reject(new Error("Browser STT ended without result"))
    );
    if (!handle) reject(new Error("Browser STT not supported"));
  });
}

// ─── BROWSER SPEECH RECOGNITION (final fallback) ─────────────
let activeRecognition: { abort?: () => void; stop: () => void } | null = null;

export function startBrowserListening(
  onResult: (text: string) => void,
  onEnd: () => void
): { stop: () => void } | null {
  const SpeechRecognition =
    (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

  if (!SpeechRecognition) return null;

  // Ensure only ONE recognition session is ever alive at a time
  if (activeRecognition) {
    try {
      activeRecognition.abort ? activeRecognition.abort() : activeRecognition.stop();
    } catch {
      // Ignore already-stopped recognition errors
    }
    activeRecognition = null;
  }

  const recognition = new SpeechRecognition();
  activeRecognition = recognition;
  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  let deliveredResult = false;
  let ended = false;

  const finish = () => {
    if (ended) return;
    ended = true;
    if (activeRecognition === recognition) {
      activeRecognition = null;
    }
    onEnd();
  };

  recognition.onresult = (event: any) => {
    if (deliveredResult) return;
    const latest = event.results?.[event.results.length - 1];
    const transcript = latest?.[0]?.transcript ?? "";
    if (!transcript.trim()) return;
    deliveredResult = true;
    try {
      recognition.stop();
    } catch {
      // Ignore if already stopping
    }
    onResult(transcript);
  };

  recognition.onerror = () => finish();
  recognition.onend = () => finish();

  recognition.start();
  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        // Ignore if already stopped
      }
      finish();
    },
  };
}

// ─── TTS: ElevenLabs (server) → Browser fallback ─────────────
let currentAudio: HTMLAudioElement | null = null;
let speechGeneration = 0;
let pendingSpeakTimer: number | null = null;

export async function speakWithFallback(
  text: string,
  onEnd?: () => void
): Promise<void> {
  stopSpeaking();
  const gen = ++speechGeneration;
  const spokenText = cleanTextForSpeech(text);
  if (!spokenText) {
    onEnd?.();
    return;
  }

  if (!HAS_SUPABASE) {
    browserSpeak(spokenText, onEnd, gen);
    return;
  }

  try {
    console.log("TTS: trying ElevenLabs via server");
    const resp = await fetch(`${BASE_URL}/functions/v1/voice-speak`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ANON_KEY}`,
      },
      body: JSON.stringify({ text: spokenText }),
    });

    if (gen !== speechGeneration) return;

    const ct = resp.headers.get("Content-Type") || "";
    if (resp.ok && (ct.includes("audio/") || ct.includes("application/octet-stream"))) {
      const provider = resp.headers.get("X-TTS-Provider") || "elevenlabs";
      console.log(`TTS: success with ${provider}`);

      const blob = await resp.blob();
      if (gen !== speechGeneration) return;
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      currentAudio = audio;

      let finished = false;
      const done = () => {
        if (finished || gen !== speechGeneration) return;
        finished = true;
        URL.revokeObjectURL(url);
        if (currentAudio === audio) currentAudio = null;
        onEnd?.();
      };

      audio.onended = done;
      audio.onerror = () => {
        if (finished || gen !== speechGeneration) return;
        finished = true;
        URL.revokeObjectURL(url);
        if (currentAudio === audio) currentAudio = null;
        console.warn("TTS: audio playback error, falling to browser");
        browserSpeak(spokenText, onEnd, gen);
      };

      await audio.play();
      return;
    }

    // Non-audio response = error/fallback signal
    const err = await resp.json().catch(() => ({}));
    console.warn("TTS: server returned fallback signal:", err);
    browserSpeak(spokenText, onEnd, gen);
  } catch (e) {
    if (gen !== speechGeneration) return;
    console.warn("TTS: server error, using browser:", e);
    browserSpeak(spokenText, onEnd, gen);
  }
}

function browserSpeak(text: string, onEnd?: () => void, expectedGen?: number) {
  if (!window.speechSynthesis) {
    onEnd?.();
    return;
  }

  const gen = expectedGen ?? ++speechGeneration;
  if (pendingSpeakTimer !== null) {
    window.clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }

  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore synth cancel errors
  }

  // Brief delay avoids Chrome/macOS cancel()+speak() race causing replay or drop
  pendingSpeakTimer = window.setTimeout(() => {
    pendingSpeakTimer = null;
    if (gen !== speechGeneration) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 1;
    utterance.pitch = 1;

    let finished = false;
    const done = () => {
      if (finished || gen !== speechGeneration) return;
      finished = true;
      onEnd?.();
    };

    utterance.onend = done;
    utterance.onerror = done;

    try {
      window.speechSynthesis.resume();
    } catch {
      // Ignore if not paused
    }
    window.speechSynthesis.speak(utterance);
  }, 45);
}

// ─── CONTROLS ─────────────────────────────────────────────────
export function stopSpeaking() {
  speechGeneration += 1;
  if (pendingSpeakTimer !== null) {
    window.clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.src = "";
    currentAudio = null;
  }
  try {
    window.speechSynthesis?.cancel();
  } catch {
    // Ignore synth cancel errors
  }
}

export function interruptSpeaking(): boolean {
  const wasPlaying = !!(currentAudio && !currentAudio.paused);
  const wasSynthesizing = !!window.speechSynthesis?.speaking;

  stopSpeaking();

  return wasPlaying || wasSynthesizing;
}

export function isSpeechSupported() {
  return !!(
    navigator.mediaDevices?.getUserMedia ||
    (window as any).SpeechRecognition ||
    (window as any).webkitSpeechRecognition
  );
}
