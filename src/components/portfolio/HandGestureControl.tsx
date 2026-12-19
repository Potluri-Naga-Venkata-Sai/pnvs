import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CameraOff,
  Hand,
  Loader2,
  PauseCircle,
  X,
} from "lucide-react";
import type { HandLandmarker, NormalizedLandmark } from "@mediapipe/tasks-vision";
import { executePortfolioAction } from "./portfolioControl";

const SECTION_ORDER = [
  "about",
  "projects",
  "jd-matcher",
  "activity",
  "experience",
  "academics",
  "certifications",
  "skills",
  "contact",
];

const HAND_CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

const WASM_CDN =
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm";
const MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

type GestureState =
  | "idle"
  | "up"
  | "down"
  | "left"
  | "right"
  | "paused";

type Status = "off" | "loading" | "active" | "error";

function getCurrentSectionIndex(): number {
  const marker = window.scrollY + window.innerHeight * 0.35;
  let bestIdx = 0;
  SECTION_ORDER.forEach((id, idx) => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= marker) {
      bestIdx = idx;
    }
  });
  return bestIdx;
}

function isFistClosed(lm: NormalizedLandmark[]): boolean {
  const wrist = lm[0];
  const palmRef = Math.hypot(lm[9].x - wrist.x, lm[9].y - wrist.y) || 0.1;
  const tips = [8, 12, 16, 20];
  const folded = tips.filter((i) => {
    const d = Math.hypot(lm[i].x - wrist.x, lm[i].y - wrist.y);
    return d < palmRef * 1.15;
  });
  return folded.length >= 3;
}

const HandGestureControl = () => {
  const [status, setStatus] = useState<Status>("off");
  const [gesture, setGesture] = useState<GestureState>("idle");
  const [label, setLabel] = useState<string>("Show hand to control");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<HandLandmarker | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastVideoTimeRef = useRef<number>(-1);
  const lastSwipeRef = useRef<number>(0);
  const lastSwipeDirRef = useRef<"left" | "right" | null>(null);
  const swipeArmedRef = useRef<boolean>(true);
  const centerHoldSinceRef = useRef<number | null>(null);
  const historyRef = useRef<{ x: number; t: number }[]>([]);
  const activeSessionRef = useRef<boolean>(false);

  const cleanup = useCallback(() => {
    activeSessionRef.current = false;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (landmarkerRef.current) {
      try {
        landmarkerRef.current.close();
      } catch {
        // Ignore close errors
      }
      landmarkerRef.current = null;
    }
    historyRef.current = [];
    lastVideoTimeRef.current = -1;
    lastSwipeDirRef.current = null;
    swipeArmedRef.current = true;
    centerHoldSinceRef.current = null;
    setGesture("idle");
    setLabel("Show hand to control");
  }, []);

  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  const stopControl = useCallback(() => {
    cleanup();
    setStatus("off");
    setErrorMsg(null);
  }, [cleanup]);

  const drawOverlay = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    landmarks: NormalizedLandmark[] | null,
    palmX: number | null,
    palmY: number | null,
    currentGesture: GestureState
  ) => {
    ctx.clearRect(0, 0, w, h);

    // Subtle zone guides (Top = Scroll Up, Bottom = Scroll Down)
    ctx.save();
    ctx.strokeStyle =
      currentGesture === "up"
        ? "rgba(34, 197, 94, 0.75)"
        : "rgba(255, 255, 255, 0.16)";
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.36);
    ctx.lineTo(w, h * 0.36);
    ctx.stroke();

    ctx.strokeStyle =
      currentGesture === "down"
        ? "rgba(34, 197, 94, 0.75)"
        : "rgba(255, 255, 255, 0.16)";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.64);
    ctx.lineTo(w, h * 0.64);
    ctx.stroke();
    ctx.restore();

    if (!landmarks) return;

    // Draw mirrored skeleton
    ctx.strokeStyle = "rgba(34, 197, 94, 0.85)";
    ctx.lineWidth = 1.6;
    for (const [a, b] of HAND_CONNECTIONS) {
      const p1 = landmarks[a];
      const p2 = landmarks[b];
      ctx.beginPath();
      ctx.moveTo((1 - p1.x) * w, p1.y * h);
      ctx.lineTo((1 - p2.x) * w, p2.y * h);
      ctx.stroke();
    }

    ctx.fillStyle = "#4ade80";
    for (const p of landmarks) {
      ctx.beginPath();
      ctx.arc((1 - p.x) * w, p.y * h, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Palm crosshair
    if (palmX !== null && palmY !== null) {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(palmX * w, palmY * h, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const startLoop = useCallback(() => {
    const tick = () => {
      if (!activeSessionRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const landmarker = landmarkerRef.current;

      if (video && canvas && landmarker && video.readyState >= 2) {
        const ctx = canvas.getContext("2d");
        const now = performance.now();

        if (video.currentTime !== lastVideoTimeRef.current) {
          lastVideoTimeRef.current = video.currentTime;
          const result = landmarker.detectForVideo(video, now);
          const lm = result.landmarks?.[0] ?? null;

          if (!lm) {
            historyRef.current = [];
            swipeArmedRef.current = true;
            centerHoldSinceRef.current = null;
            setGesture("idle");
            setLabel("Show hand to control");
            if (ctx) drawOverlay(ctx, canvas.width, canvas.height, null, null, null, "idle");
          } else {
            // Mirrored palm center using wrist + MCP joints
            const palmPoints = [0, 5, 9, 13, 17];
            const rawX =
              palmPoints.reduce((sum, i) => sum + lm[i].x, 0) / palmPoints.length;
            const palmX = 1 - rawX;
            const palmY =
              palmPoints.reduce((sum, i) => sum + lm[i].y, 0) / palmPoints.length;

            // Closed fist = clutch pause
            if (isFistClosed(lm)) {
              historyRef.current = [];
              setGesture("paused");
              setLabel("Fist · Paused");
              if (ctx)
                drawOverlay(ctx, canvas.width, canvas.height, lm, palmX, palmY, "paused");
            } else {
              // Track horizontal motion for Left / Right section jumps
              // Return-stroke protection: after a swipe, require pausing near center
              // before arming another swipe so bringing your hand back never re-triggers.
              const history = historyRef.current;
              history.push({ x: palmX, t: now });
              while (history.length > 0 && now - history[0].t > 340) {
                history.shift();
              }

              const inCenterBand = palmX >= 0.34 && palmX <= 0.66;
              const speedX =
                history.length >= 2
                  ? Math.abs(palmX - history[history.length - 2].x)
                  : 0;
              const isCalm = speedX < 0.035;

              if (!swipeArmedRef.current) {
                if (inCenterBand && isCalm && now - lastSwipeRef.current > 450) {
                  if (centerHoldSinceRef.current === null) {
                    centerHoldSinceRef.current = now;
                  } else if (now - centerHoldSinceRef.current >= 220) {
                    swipeArmedRef.current = true;
                    centerHoldSinceRef.current = null;
                    historyRef.current = [];
                  }
                } else {
                  centerHoldSinceRef.current = null;
                }
              }

              let detected: GestureState = "idle";
              let statusText = swipeArmedRef.current
                ? "Center · Hold still"
                : "Bring hand back to center";

              if (
                swipeArmedRef.current &&
                history.length >= 3 &&
                now - lastSwipeRef.current > 650
              ) {
                const startX = history[0].x;
                const dx = palmX - startX;
                const absDx = Math.abs(dx);
                // Ignore return-stroke back into the opposite side of center within 1.4s
                const sameOrCooled = (dir: "left" | "right") =>
                  lastSwipeDirRef.current === null ||
                  lastSwipeDirRef.current === dir ||
                  now - lastSwipeRef.current > 1400;

                // Require a deliberate flick from roughly near center/opposite side
                if (dx > 0.16 && absDx > 0 && sameOrCooled("right")) {
                  lastSwipeRef.current = now;
                  lastSwipeDirRef.current = "right";
                  swipeArmedRef.current = false;
                  centerHoldSinceRef.current = null;
                  historyRef.current = [];
                  const cur = getCurrentSectionIndex();
                  const nextId =
                    SECTION_ORDER[Math.min(SECTION_ORDER.length - 1, cur + 1)];
                  executePortfolioAction({ scrollTo: nextId });
                  detected = "right";
                  statusText = `Next → ${nextId}`;
                } else if (dx < -0.16 && absDx > 0 && sameOrCooled("left")) {
                  lastSwipeRef.current = now;
                  lastSwipeDirRef.current = "left";
                  swipeArmedRef.current = false;
                  centerHoldSinceRef.current = null;
                  historyRef.current = [];
                  const cur = getCurrentSectionIndex();
                  const prevId = SECTION_ORDER[Math.max(0, cur - 1)];
                  executePortfolioAction({ scrollTo: prevId });
                  detected = "left";
                  statusText = `Prev ← ${prevId}`;
                }
              }

              // Fast continuous edge zone scrolling (behavior: "instant" bypasses CSS scroll-behavior: smooth)
              if (detected === "idle" && now - lastSwipeRef.current > 280) {
                if (palmY < 0.36) {
                  const strength = (0.36 - palmY) / 0.36;
                  const delta = -(18 + strength * 42);
                  window.scrollBy({ top: delta, behavior: "instant" });
                  detected = "up";
                  statusText = "Scrolling Up ↑";
                } else if (palmY > 0.64) {
                  const strength = (palmY - 0.64) / 0.36;
                  const delta = 18 + strength * 42;
                  window.scrollBy({ top: delta, behavior: "instant" });
                  detected = "down";
                  statusText = "Scrolling Down ↓";
                }
              }

              if (now - lastSwipeRef.current < 500 && lastSwipeRef.current > 0) {
                // preserve recent swipe feedback
              } else {
                setGesture(detected);
                setLabel(statusText);
              }
              if (detected === "left" || detected === "right") {
                setGesture(detected);
                setLabel(statusText);
              }

              if (ctx) {
                drawOverlay(ctx, canvas.width, canvas.height, lm, palmX, palmY, detected);
              }
            }
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const startControl = useCallback(async () => {
    setErrorMsg(null);
    setStatus("loading");
    setLabel("Requesting camera...");
    activeSessionRef.current = true;

    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("error");
      setErrorMsg("Camera API isn't supported in this browser.");
      activeSessionRef.current = false;
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 320 },
          height: { ideal: 240 },
        },
        audio: false,
      });

      if (!activeSessionRef.current) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setLabel("Loading hand tracker...");
      const vision = await import("@mediapipe/tasks-vision");
      const fileset = await vision.FilesetResolver.forVisionTasks(WASM_CDN);

      let landmarker: HandLandmarker;
      try {
        landmarker = await vision.HandLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: "GPU" },
          runningMode: "VIDEO",
          numHands: 1,
        });
      } catch {
        landmarker = await vision.HandLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: MODEL_URL, delegate: "CPU" },
          runningMode: "VIDEO",
          numHands: 1,
        });
      }

      if (!activeSessionRef.current) {
        landmarker.close();
        stream.getTracks().forEach((t) => t.stop());
        return;
      }

      landmarkerRef.current = landmarker;
      setStatus("active");
      setLabel("Show hand to control");
      startLoop();
    } catch (err) {
      cleanup();
      setStatus("error");
      const msg =
        err instanceof DOMException && err.name === "NotAllowedError"
          ? "Camera permission denied. Allow camera access to use hand gestures."
          : err instanceof DOMException && err.name === "NotFoundError"
            ? "No camera detected on this device."
            : "Could not start hand tracking. Check your connection and retry.";
      setErrorMsg(msg);
    }
  }, [cleanup, startLoop]);

  const handleToggle = () => {
    if (status === "off" || status === "error") {
      void startControl();
    } else {
      stopControl();
    }
  };

  const GestureIcon =
    gesture === "up"
      ? ArrowUp
      : gesture === "down"
        ? ArrowDown
        : gesture === "left"
          ? ArrowLeft
          : gesture === "right"
            ? ArrowRight
            : gesture === "paused"
              ? PauseCircle
              : Hand;

  return (
    <>
      {/* Top-Left Opt-In Button beside ThemeToggle */}
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={status === "active" || status === "loading"}
        title="Control portfolio with webcam hand gestures"
        className={`fixed top-5 left-[68px] z-50 inline-flex items-center gap-2 px-3 py-2 rounded-full glass border shadow-lg text-xs font-mono transition-all ${
          status === "active"
            ? "border-primary/60 text-primary bg-primary/10"
            : status === "loading"
              ? "border-amber-500/50 text-amber-400"
              : "border-border text-muted-foreground hover:text-primary hover:border-primary/40"
        }`}
      >
        {status === "loading" ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <Hand size={14} />
        )}
        <span className="hidden sm:inline">
          {status === "active"
            ? "Hands ON"
            : status === "loading"
              ? "Starting..."
              : "Hand Control"}
        </span>
        {status === "active" && (
          <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
        )}
      </button>

      {/* Bottom-Center Floating Mirror HUD (outer div handles centering, inner animates) */}
      <AnimatePresence>
        {status !== "off" && (
          <div className="fixed bottom-[88px] left-1/2 -translate-x-1/2 z-50">
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.94 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="glass rounded-2xl border-primary/40 shadow-2xl overflow-hidden w-[252px]"
            >
              {/* HUD Header */}
              <div className="px-3 py-2 border-b border-border/60 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <GestureIcon
                    size={13}
                    className={
                      gesture === "paused"
                        ? "text-amber-400 shrink-0"
                        : "text-primary shrink-0"
                    }
                  />
                  <span className="text-[11px] font-mono text-foreground truncate">
                    {label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={stopControl}
                  aria-label="Stop hand gesture control"
                  className="p-0.5 rounded text-muted-foreground hover:text-foreground transition-colors shrink-0"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Mirrored Camera View + Skeleton Overlay */}
              {status === "error" ? (
                <div className="p-4 text-center space-y-2">
                  <CameraOff size={20} className="text-red-400 mx-auto" />
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    {errorMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => void startControl()}
                    className="px-3 py-1 rounded-lg border border-primary/40 bg-primary/10 text-primary text-[11px] font-mono hover:bg-primary/20 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              ) : (
                <>
                  <div className="relative w-full h-[142px] bg-black/80 overflow-hidden">
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      className="w-full h-full object-cover scale-x-[-1] opacity-85"
                    />
                    <canvas
                      ref={canvasRef}
                      width={252}
                      height={142}
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    />
                    {status === "loading" && (
                      <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-1.5">
                        <Loader2 size={18} className="text-primary animate-spin" />
                        <span className="text-[10px] font-mono text-white/80">
                          {label}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Quick Gesture Legend */}
                  <div className="px-2.5 py-2 border-t border-border/60 grid grid-cols-4 gap-1 text-center text-[9px] font-mono text-muted-foreground">
                    <span className={gesture === "up" ? "text-primary font-semibold" : ""}>
                      ↑ Top
                    </span>
                    <span className={gesture === "down" ? "text-primary font-semibold" : ""}>
                      ↓ Btm
                    </span>
                    <span className={gesture === "left" ? "text-primary font-semibold" : ""}>
                      ← Prev
                    </span>
                    <span className={gesture === "right" ? "text-primary font-semibold" : ""}>
                      → Next
                    </span>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HandGestureControl;
