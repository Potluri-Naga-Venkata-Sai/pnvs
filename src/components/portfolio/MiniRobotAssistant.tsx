import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Brain,
  Check,
  ChevronRight,
  Compass,
  Copy,
  Download,
  Mic,
  MicOff,
  PlayCircle,
  Square,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  isSpeechSupported,
  speakWithFallback,
  startRecording,
  stopSpeaking,
} from "./VoiceHandler";
import { executePortfolioAction } from "./portfolioControl";
import {
  askPortfolioAssistant,
  isGeminiEnabled,
  type ConversationTurn,
} from "./geminiAssistant";

const VIDEO_PORTFOLIO_URL =
  "https://drive.google.com/file/d/1SFNJbVUM0eo1OreCMr3veQY7eZYIgLA0/view?usp=sharing";
const EMAIL = "nagavenkatasaipotluri@gmail.com";

const TOUR_STEPS = [
  {
    id: "about",
    label: "About",
    text: "Starting with About Me: Naga Venkata Sai is a Robotics and Automation Engineer and AI/ML developer pursuing B.Tech CSE at LPU with an 8.02 CGPA.",
  },
  {
    id: "projects",
    label: "Projects",
    text: "Here are 13 projects grouped into Robotics, AI/ML, Web Full Stack, and C++/Java/Python systems. Click any heading to expand or open Full View.",
  },
  {
    id: "jd-matcher",
    label: "JD Auto-Match",
    text: "Try JD Auto-Match! Paste any job description to get a verified skill match score and the best resume to download.",
  },
  {
    id: "activity",
    label: "Activity",
    text: "Under Developer Activity: over 500 DSA problems solved, 3 HackerRank Gold badges, and a 5-star C++ rating.",
  },
  {
    id: "experience",
    label: "Experience",
    text: "In Experience: AI-Powered NLP Intern at Algo Tutor Academy, fine-tuning BERT and GPT models up to 89% accuracy.",
  },
  {
    id: "certifications",
    label: "Certifications",
    text: "These 11 verified certifications include IBM Agentic AI, Oracle Cloud AI, and Automation Anywhere RPA — click any floating card to inspect.",
  },
  {
    id: "skills",
    label: "Skills",
    text: "Skills float across three opposing rows covering C++, Python, PyTorch, inverse kinematics, Make.com, UiPath, AWS, and Docker.",
  },
  {
    id: "contact",
    label: "Contact",
    text: "That concludes the tour! Use the Contact form or copy Sai's email anytime to reach out.",
  },
];

const PITCH_TEXT =
  "Hi! I'm ATLAS-Jr, introducing Naga Venkata Sai Potluri. He is a Robotics and Automation Engineer and AI/ML developer, graduating in 2027 with an 8.02 CGPA. In robotics, he built Project Atlas, an autonomous 6-axis robot arm controller that improved execution time by 34.4%. In automation, he builds Make.com and Human-in-the-Loop workflows and is certified by Automation Anywhere. In AI/ML, he trained PyTorch vision models, interned in NLP with BERT and GPT, and shipped Crackly, a full-stack AI interview platform. Backed by over 500 DSA problems solved, he is ready to contribute from day one!";

const SAMPLE_QUESTIONS = [
  "Explain Project Atlas workflow",
  "How does LinkedIn Automation work?",
  "How does Crackly work?",
  "Explain Wood Defect Detection",
  "What are his top skills?",
  "Why should I hire Sai?",
];

const MiniRobotAssistant = () => {
  const [open, setOpen] = useState(false);
  const [fullMessage, setFullMessage] = useState(
    "Hi recruiter! I'm ATLAS-Jr. Take a guided portfolio tour, hear Sai's 30-second pitch, or ask me anything by voice!"
  );
  const [displayedText, setDisplayedText] = useState(
    "Hi recruiter! I'm ATLAS-Jr. Take a guided portfolio tour, hear Sai's 30-second pitch, or ask me anything by voice!"
  );
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isWaving, setIsWaving] = useState(false);

  const listenerRef = useRef<{ stop: () => void } | null>(null);
  const waveTimerRef = useRef<number | null>(null);
  const typeTimerRef = useRef<number | null>(null);
  const silentTimerRef = useRef<number | null>(null);
  const autoListenTimerRef = useRef<number | null>(null);
  const historyRef = useRef<ConversationTurn[]>([]);

  // Cursor-tracking eyes
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const dx = (e.clientX / window.innerWidth - 0.5) * 5;
      const dy = (e.clientY / window.innerHeight - 0.5) * 3.5;
      setEyeOffset({
        x: Math.max(-2.6, Math.min(2.6, dx)),
        y: Math.max(-1.8, Math.min(1.8, dy)),
      });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // Natural blinking
  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 3600);
    return () => window.clearInterval(interval);
  }, []);

  const clearTypewriter = () => {
    if (typeTimerRef.current !== null) {
      window.clearInterval(typeTimerRef.current);
      typeTimerRef.current = null;
    }
  };

  // Visual live typewriter speaking (works both with & without sound!)
  const startSpeakingText = useCallback((text: string) => {
    clearTypewriter();
    setFullMessage(text);
    const words = text.split(" ");
    let i = 0;
    setDisplayedText("");
    typeTimerRef.current = window.setInterval(() => {
      i += 1;
      setDisplayedText(words.slice(0, i).join(" "));
      if (i >= words.length) {
        clearTypewriter();
      }
    }, 65);
  }, []);

  const setStaticText = useCallback((text: string) => {
    clearTypewriter();
    setFullMessage(text);
    setDisplayedText(text);
  }, []);

  const clearSilentTimer = () => {
    if (silentTimerRef.current !== null) {
      window.clearTimeout(silentTimerRef.current);
      silentTimerRef.current = null;
    }
  };

  const clearAutoListenTimer = () => {
    if (autoListenTimerRef.current !== null) {
      window.clearTimeout(autoListenTimerRef.current);
      autoListenTimerRef.current = null;
    }
  };

  const stopAll = useCallback(() => {
    clearTypewriter();
    clearSilentTimer();
    clearAutoListenTimer();
    setTourIndex(null);
    listenerRef.current?.stop();
    listenerRef.current = null;
    setIsListening(false);
    setIsThinking(false);
    stopSpeaking();
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
      stopAll();
    };
  }, [stopAll]);

  const triggerWave = () => {
    setIsWaving(true);
    if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
    waveTimerRef.current = window.setTimeout(() => setIsWaving(false), 1200);
  };

  const explain = useCallback(
    (text: string, onDone?: () => void) => {
      clearSilentTimer();
      startSpeakingText(text);
      triggerWave();
      setIsSpeaking(true);

      if (!voiceEnabled) {
        stopSpeaking();
        // Keep the robot visually talking & moving for the duration of the visual caption
        const readDuration = Math.max(2200, Math.min(7000, text.split(" ").length * 90));
        silentTimerRef.current = window.setTimeout(() => {
          silentTimerRef.current = null;
          setIsSpeaking(false);
          onDone?.();
        }, readDuration);
        return;
      }

      speakWithFallback(text, () => {
        setIsSpeaking(false);
        setDisplayedText(text);
        onDone?.();
      });
    },
    [voiceEnabled, startSpeakingText]
  );

  const goToTourStep = useCallback(
    (idx: number) => {
      if (idx >= TOUR_STEPS.length) {
        setTourIndex(null);
        setStaticText(
          "Tour complete! Feel free to ask me anything or copy Sai's email anytime."
        );
        return;
      }
      const step = TOUR_STEPS[idx];
      setTourIndex(idx);
      executePortfolioAction({ scrollTo: step.id });
      explain(step.text);
    },
    [explain, setStaticText]
  );

  const askQuestion = useCallback(
    async (rawQuestion: string) => {
      const cleaned = rawQuestion.trim();
      if (!cleaned) return;
      clearAutoListenTimer();
      listenerRef.current?.stop();
      listenerRef.current = null;
      setIsListening(false);
      setTourIndex(null);
      setIsThinking(true);
      setStaticText("Thinking...");

      const reply = await askPortfolioAssistant(cleaned, historyRef.current);
      historyRef.current = [
        ...historyRef.current.slice(-6),
        { role: "user", text: cleaned },
        { role: "assistant", text: reply.text },
      ];
      setIsThinking(false);
      executePortfolioAction(reply.action);
      explain(reply.text);
    },
    [explain, setStaticText]
  );

  const startVoiceListen = useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
    setTourIndex(null);

    const handle = startRecording(
      (transcript) => {
        setIsListening(false);
        listenerRef.current = null;
        if (!transcript.trim()) {
          setStaticText("Didn't catch that — tap Ask Me or pick a sample question below.");
          return;
        }
        void askQuestion(transcript);
      },
      () => {
        setIsListening(false);
        listenerRef.current = null;
      }
    );
    if (handle) {
      listenerRef.current = handle;
      setIsListening(true);
      setStaticText("Listening... Speak your question, or tap any sample question below!");
    } else {
      setStaticText("Pick any sample question below, or type in the Recruiter Bot on the right!");
    }
  }, [askQuestion, setStaticText]);

  const handleToggleOpen = () => {
    if (!open) {
      setOpen(true);
      triggerWave();
      if (isSpeechSupported()) {
        setStaticText("Opening mic... Ask me anything or tap a sample question below!");
        clearAutoListenTimer();
        autoListenTimerRef.current = window.setTimeout(() => {
          autoListenTimerRef.current = null;
          startVoiceListen();
        }, 120);
      } else {
        setStaticText("Hi recruiter! Tap any sample question below or try the Guided Tour.");
      }
    } else {
      stopAll();
      setOpen(false);
    }
  };

  const handleStartTour = () => {
    clearAutoListenTimer();
    listenerRef.current?.stop();
    listenerRef.current = null;
    setIsListening(false);
    goToTourStep(0);
  };

  const handleNextTourStep = () => {
    if (tourIndex === null) {
      handleStartTour();
    } else {
      goToTourStep(tourIndex + 1);
    }
  };

  const handlePitch = () => {
    clearAutoListenTimer();
    listenerRef.current?.stop();
    listenerRef.current = null;
    setIsListening(false);
    setTourIndex(null);
    explain(PITCH_TEXT);
  };

  const handleRoboticsHighlight = () => {
    setTourIndex(null);
    clearAutoListenTimer();
    listenerRef.current?.stop();
    listenerRef.current = null;
    setIsListening(false);
    executePortfolioAction({
      scrollTo: "projects",
      projectCategory: "robotics-projects",
    });
    explain(
      "In Project Atlas, the controller first scans the 3D workcell and reads object poses even with sensor noise. Next, it solves inverse kinematics and checks for collisions — if an obstacle blocks the way, it runs Dijkstra on a 3D waypoint grid with shortcutting. Finally, it closes the gripper, recovers automatically from any slip fault, and places the part, finishing 34.4% faster with 9.1% less joint movement."
    );
  };

  const handleAiMlHighlight = () => {
    setTourIndex(null);
    clearAutoListenTimer();
    listenerRef.current?.stop();
    listenerRef.current = null;
    setIsListening(false);
    executePortfolioAction({
      scrollTo: "projects",
      projectCategory: "ai-ml-projects",
    });
    explain(
      "In Wood Knot & Decay Defect Detection, an operator uploads a timber image to the dashboard, which sends it to a FastAPI server. The server resizes it to 224x224, runs a fine-tuned MobileNetV3-Large PyTorch model across five defect classes, and sends back the confidence score and probabilities so the UI plots a live Chart.js grading chart."
    );
  };

  const handleVoiceQuestion = () => {
    clearAutoListenTimer();
    if (isListening) {
      listenerRef.current?.stop();
      listenerRef.current = null;
      setIsListening(false);
      return;
    }
    startVoiceListen();
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setStaticText(`Copied ${EMAIL} to clipboard!`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const activeMode = isSpeaking || isWaving;

  return (
    <div className="fixed bottom-4 left-4 min-[1400px]:left-6 z-40 hidden md:flex flex-col items-start gap-2.5">
      {/* Interactive Speech Bubble Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="glass w-[290px] rounded-2xl rounded-bl-sm p-3.5 shadow-2xl border-primary/40 space-y-3"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-border/60">
              <div className="flex items-center gap-2 min-w-0">
                <Bot size={15} className="text-primary shrink-0" />
                <span className="text-xs font-mono font-semibold text-primary truncate">
                  ATLAS-Jr
                </span>
                <span className="text-[10px] font-mono text-muted-foreground">
                  {isThinking
                    ? "· Thinking..."
                    : isSpeaking
                      ? "· Talking..."
                      : isListening
                        ? "· Listening"
                        : tourIndex !== null
                          ? `· Tour ${tourIndex + 1}/${TOUR_STEPS.length}`
                          : isGeminiEnabled()
                            ? "· Gemini AI"
                            : "· Ready"}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setVoiceEnabled((v) => {
                      const next = !v;
                      if (!next) {
                        stopSpeaking();
                      }
                      return next;
                    });
                  }}
                  aria-pressed={voiceEnabled}
                  title={voiceEnabled ? "Voice audio: ON" : "Voice audio: OFF (captions only)"}
                  aria-label={voiceEnabled ? "Mute robot voice" : "Unmute robot voice"}
                  className={`p-1 rounded-md transition-colors ${
                    voiceEnabled
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {voiceEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopAll();
                    setOpen(false);
                  }}
                  aria-label="Close ATLAS-Jr panel"
                  className="p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={13} />
                </button>
              </div>
            </div>

            {/* Live Spoken Caption */}
            <div className="max-h-[125px] overflow-y-auto terminal-scrollbar rounded-lg bg-background/50 border border-border/50 px-2.5 py-2">
              <p className="text-xs text-foreground/90 leading-relaxed whitespace-pre-line">
                {displayedText}
                {isSpeaking && displayedText.length < fullMessage.length && (
                  <span className="inline-block w-1.5 h-3.5 bg-primary ml-0.5 align-middle animate-pulse" />
                )}
              </p>
            </div>

            {/* Sample Questions */}
            <div>
              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                Try asking
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void askQuestion(q)}
                    className="px-2 py-1 rounded-full border border-border bg-secondary/45 hover:border-primary/45 hover:text-primary text-[10px] text-muted-foreground transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Guided Tour Controls */}
            {tourIndex !== null && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleNextTourStep}
                  className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-[11px] font-medium hover:opacity-90 transition-opacity"
                >
                  <span>
                    {tourIndex + 1 < TOUR_STEPS.length
                      ? `Next: ${TOUR_STEPS[tourIndex + 1].label}`
                      : "Finish Tour"}
                  </span>
                  <ChevronRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={stopAll}
                  className="px-2.5 py-1.5 rounded-lg border border-border bg-secondary/50 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  Stop
                </button>
              </div>
            )}

            {/* Primary Actions */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={handleStartTour}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-primary/35 bg-primary/10 hover:bg-primary/20 text-[11px] font-medium text-primary transition-colors"
              >
                <Compass size={12} />
                <span>Guided Tour</span>
              </button>
              <button
                type="button"
                onClick={
                  isSpeaking
                    ? () => {
                        stopSpeaking();
                        clearTypewriter();
                        setDisplayedText(fullMessage);
                        setIsSpeaking(false);
                      }
                    : handlePitch
                }
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-colors ${
                  isSpeaking
                    ? "border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20"
                    : "border-primary/35 bg-primary/10 hover:bg-primary/20 text-primary"
                }`}
              >
                {isSpeaking ? <Square size={11} /> : <Volume2 size={12} />}
                <span>{isSpeaking ? "Stop" : "30s Pitch"}</span>
              </button>
              <button
                type="button"
                onClick={handleRoboticsHighlight}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-[11px] text-foreground/90 transition-colors"
              >
                <Bot size={12} className="text-primary" />
                <span>Robotics</span>
              </button>
              <button
                type="button"
                onClick={handleAiMlHighlight}
                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-[11px] text-foreground/90 transition-colors"
              >
                <Brain size={12} className="text-primary" />
                <span>AI / ML</span>
              </button>
            </div>

            {/* Ask by Voice + Quick Shortcuts */}
            <div className="pt-2 border-t border-border/60 flex flex-wrap gap-1.5">
              {isSpeechSupported() && (
                <button
                  type="button"
                  onClick={handleVoiceQuestion}
                  className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg border text-[11px] font-medium transition-colors ${
                    isListening
                      ? "border-red-500/40 bg-red-500/15 text-red-400"
                      : "border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-foreground/90"
                  }`}
                >
                  {isListening ? <MicOff size={12} /> : <Mic size={12} className="text-primary" />}
                  <span>{isListening ? "Listening..." : "Ask Me"}</span>
                </button>
              )}
              <a
                href="/cv-robotics.pdf"
                download="Naga_Venkata_Sai_Resume_Robotics.pdf"
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-[11px] text-muted-foreground transition-colors"
                title="Download Robotics CV"
              >
                <Download size={11} />
                <span>CV</span>
              </a>
              <a
                href={VIDEO_PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-[11px] text-muted-foreground transition-colors"
                title="Watch Video Portfolio"
              >
                <PlayCircle size={11} />
                <span>Video</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-border bg-secondary/50 hover:border-primary/40 hover:text-primary text-[11px] text-muted-foreground transition-colors"
                title="Copy email address"
              >
                {copied ? <Check size={11} className="text-primary" /> : <Copy size={11} />}
                <span>{copied ? "Copied" : "Email"}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Large Animated Robot Mascot */}
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-expanded={open}
        aria-label="Interact with ATLAS-Jr robot guide"
        className="group flex items-center gap-3 focus:outline-none"
      >
        <motion.div
          animate={
            isSpeaking
              ? {
                  y: [0, -8, -2, -7, 0],
                  x: [0, 4, -4, 3, 0],
                  rotate: [0, -5, 5, -3, 0],
                }
              : {
                  y: [0, -5, 0],
                  x: 0,
                  rotate: 0,
                }
          }
          transition={
            isSpeaking
              ? { duration: 1.05, repeat: Infinity, ease: "easeInOut" }
              : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
          }
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className={`relative w-28 h-28 2xl:w-32 2xl:h-32 rounded-3xl glass shadow-2xl flex items-center justify-center transition-colors ${
            isSpeaking
              ? "border-primary shadow-[0_0_36px_hsl(142_70%_45%/0.42)]"
              : "border-primary/45 group-hover:border-primary/80"
          }`}
        >
          {/* Speaking pulse ring */}
          {isSpeaking && (
            <span className="absolute inset-0 rounded-3xl border-2 border-primary/50 animate-ping pointer-events-none" />
          )}

          {/* Ambient glow */}
          <div
            className={`absolute inset-0 rounded-3xl bg-primary/15 blur-xl pointer-events-none transition-opacity ${
              isSpeaking ? "opacity-100" : "opacity-55 group-hover:opacity-95"
            }`}
          />

          <svg
            viewBox="0 0 80 80"
            className="w-24 h-24 2xl:w-28 2xl:h-28 relative z-10 overflow-visible"
            aria-hidden="true"
          >
            {/* Soundwave arcs while speaking */}
            {isSpeaking && (
              <>
                <motion.path
                  d="M 7 26 Q 2 33 7 40"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 0.65, repeat: Infinity }}
                />
                <motion.path
                  d="M 73 26 Q 78 33 73 40"
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                  strokeLinecap="round"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ duration: 0.65, repeat: Infinity, delay: 0.15 }}
                />
              </>
            )}

            {/* Antenna */}
            <motion.g
              style={{ transformOrigin: "40px 18px" }}
              animate={isSpeaking ? { rotate: [-10, 10, -10] } : { rotate: 0 }}
              transition={{ duration: 0.55, repeat: isSpeaking ? Infinity : 0, ease: "easeInOut" }}
            >
              <line
                x1="40"
                y1="17"
                x2="40"
                y2="7"
                stroke="hsl(var(--primary))"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle
                cx="40"
                cy="6"
                r={isSpeaking ? "4.8" : "3.6"}
                fill="hsl(var(--primary))"
                className="animate-pulse"
              />
            </motion.g>

            {/* Ears / Sensors */}
            <rect x="10" y="27" width="6" height="13" rx="3" fill="hsl(var(--primary))" opacity="0.82" />
            <rect x="64" y="27" width="6" height="13" rx="3" fill="hsl(var(--primary))" opacity="0.82" />

            {/* Head */}
            <rect
              x="16"
              y="17"
              width="48"
              height="31"
              rx="11"
              fill="hsl(var(--card))"
              stroke="hsl(var(--primary))"
              strokeWidth="2.4"
            />

            {/* Visor */}
            <rect
              x="22"
              y="23"
              width="36"
              height="19"
              rx="6"
              fill="#09130f"
              stroke="hsl(var(--primary) / 0.45)"
              strokeWidth="1.2"
            />

            {/* Blinking / Cursor-Tracking Eyes */}
            <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
              {isBlinking ? (
                <>
                  <line
                    x1="28"
                    y1="30.5"
                    x2="34.5"
                    y2="30.5"
                    stroke="hsl(var(--primary))"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="45.5"
                    y1="30.5"
                    x2="52"
                    y2="30.5"
                    stroke="hsl(var(--primary))"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <circle cx="31.5" cy="30.5" r="3.6" fill="hsl(var(--primary))" />
                  <circle cx="48.5" cy="30.5" r="3.6" fill="hsl(var(--primary))" />
                  <circle cx="32.6" cy="29.4" r="1.1" fill="#e8fff0" />
                  <circle cx="49.6" cy="29.4" r="1.1" fill="#e8fff0" />
                </>
              )}
            </g>

            {/* Mouth / Live Speaking Waveform */}
            {isSpeaking ? (
              <g>
                {[33, 37.5, 42, 46.5].map((x, idx) => (
                  <motion.rect
                    key={x}
                    x={x - 1.2}
                    width="2.4"
                    rx="1.2"
                    fill="hsl(var(--primary))"
                    animate={{
                      y: [38.2, 35, 38.8, 35.6, 38.2],
                      height: [2, 6.8, 1.6, 5.8, 2],
                    }}
                    transition={{
                      duration: 0.42,
                      repeat: Infinity,
                      delay: idx * 0.08,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </g>
            ) : (
              <path
                d="M 35 37.5 Q 40 40.8 45 37.5"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="1.9"
                strokeLinecap="round"
                opacity="0.9"
              />
            )}

            {/* Neck */}
            <rect x="36" y="48" width="8" height="4" rx="1.5" fill="hsl(var(--primary))" opacity="0.65" />

            {/* Body */}
            <rect
              x="24"
              y="52"
              width="32"
              height="20"
              rx="7"
              fill="hsl(var(--card))"
              stroke="hsl(var(--primary) / 0.85)"
              strokeWidth="2.2"
            />

            {/* Chest Equalizer / Core LED */}
            {isSpeaking ? (
              <g>
                {[34, 40, 46].map((x, idx) => (
                  <motion.rect
                    key={x}
                    x={x - 1.6}
                    width="3.2"
                    rx="1.6"
                    fill="hsl(var(--primary))"
                    animate={{
                      y: [63, 56.5, 64, 57.5, 63],
                      height: [3, 11, 2, 9.5, 3],
                    }}
                    transition={{
                      duration: 0.5,
                      repeat: Infinity,
                      delay: idx * 0.1,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </g>
            ) : (
              <circle
                cx="40"
                cy="62"
                r="4.2"
                fill="hsl(var(--primary))"
                className="animate-pulse"
              />
            )}

            {/* Left Arm */}
            <motion.g
              style={{ transformOrigin: "20px 56px" }}
              animate={activeMode ? { rotate: [0, 26, -8, 22, 0] } : { rotate: 0 }}
              transition={{
                duration: isSpeaking ? 0.7 : 0.9,
                repeat: isSpeaking ? Infinity : 0,
                ease: "easeInOut",
              }}
            >
              <rect
                x="14"
                y="54"
                width="6.5"
                height="14"
                rx="3.2"
                fill="hsl(var(--primary))"
                opacity="0.88"
              />
            </motion.g>

            {/* Right Arm (Waving / Gesturing) */}
            <motion.g
              style={{ transformOrigin: "60px 56px" }}
              animate={
                activeMode
                  ? { rotate: [0, -40, 14, -36, 0] }
                  : { rotate: [0, -9, 0] }
              }
              transition={{
                duration: isSpeaking ? 0.6 : isWaving ? 0.9 : 2.8,
                repeat: isSpeaking || !activeMode ? Infinity : 0,
                ease: "easeInOut",
              }}
            >
              <rect
                x="59.5"
                y="54"
                width="6.5"
                height="14"
                rx="3.2"
                fill="hsl(var(--primary))"
                opacity="0.96"
              />
            </motion.g>
          </svg>
        </motion.div>

        {!open && (
          <div className="flex flex-col items-start gap-0.5">
            <span className="px-3 py-1 rounded-full glass border-primary/35 text-xs font-mono text-foreground/90 group-hover:text-primary group-hover:border-primary/60 transition-colors shadow-sm whitespace-nowrap">
              ATLAS-Jr · Guide Me
            </span>
            <span className="px-2 text-[10px] font-mono text-muted-foreground">
              Voice tour &amp; Q&amp;A
            </span>
          </div>
        )}
      </button>
    </div>
  );
};

export default MiniRobotAssistant;
