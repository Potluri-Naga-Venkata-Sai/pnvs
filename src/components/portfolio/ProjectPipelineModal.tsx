import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Github,
  Play,
  RotateCcw,
  ShieldCheck,
  X,
  XCircle,
} from "lucide-react";
import type { ProjectPipelineConfig } from "./projectPipelines";

type StepState = "idle" | "active" | "done" | "waiting" | "rejected" | "blocked";
type RunStatus =
  | "idle"
  | "running"
  | "awaiting_hitl"
  | "completed"
  | "rejected"
  | "duplicate_blocked";

interface LogEntry {
  time: string;
  level: "info" | "ok" | "warn" | "err";
  text: string;
}

const ts = () =>
  new Date().toLocaleTimeString([], {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

interface ProjectPipelineModalProps {
  config: ProjectPipelineConfig | null;
  onClose: () => void;
}

const ProjectPipelineModal = ({ config, onClose }: ProjectPipelineModalProps) => {
  const [status, setStatus] = useState<RunStatus>("idle");
  const [stepStates, setStepStates] = useState<StepState[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [storedIds, setStoredIds] = useState<string[]>([]);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const addLog = useCallback((level: LogEntry["level"], text: string) => {
    setLogs((prev) => [...prev.slice(-9), { time: ts(), level, text }]);
  }, []);

  const startSimulation = useCallback(
    (pipeline: ProjectPipelineConfig) => {
      clearTimers();
      setStoredIds([]);
      setStatus("running");
      setStepStates(pipeline.steps.map((_, i) => (i === 0 ? "active" : "idle")));
      setLogs([
        {
          time: ts(),
          level: "info",
          text: `Initialized workflow: ${pipeline.projectName}`,
        },
      ]);

      const gateIdx = pipeline.hitl?.gateIndex ?? -1;

      pipeline.steps.forEach((step, idx) => {
        const delay = (idx + 1) * 620;
        const timerId = window.setTimeout(() => {
          if (gateIdx === idx && pipeline.hitl) {
            setStepStates((prev) =>
              prev.map((s, i) => (i < idx ? "done" : i === idx ? "waiting" : s))
            );
            setStatus("awaiting_hitl");
            addLog("warn", step.log);
            return;
          }

          if (gateIdx !== -1 && idx > gateIdx) {
            return;
          }

          setStepStates((prev) =>
            prev.map((s, i) =>
              i <= idx ? "done" : i === idx + 1 ? "active" : s
            )
          );
          addLog(step.level ?? "info", step.log);

          if (idx === pipeline.steps.length - 1) {
            setStatus("completed");
            addLog("ok", `Pipeline finished — ${pipeline.outcome}`);
          }
        }, delay);

        timersRef.current.push(timerId);
      });
    },
    [clearTimers, addLog]
  );

  useEffect(() => {
    if (!config) {
      clearTimers();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    startSimulation(config);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      clearTimers();
    };
  }, [config, onClose, clearTimers, startSimulation]);

  const handleHitlDecision = (decision: "approve" | "reject") => {
    if (!config?.hitl) return;
    const hitl = config.hitl;

    if (decision === "reject") {
      setStepStates((prev) =>
        prev.map((s, i) =>
          i === hitl.gateIndex ? "rejected" : i > hitl.gateIndex ? "idle" : s
        )
      );
      setStatus("rejected");
      addLog("err", hitl.rejectLog);
      return;
    }

    if (storedIds.includes(hitl.approvalId)) {
      setStepStates((prev) =>
        prev.map((s, i) => (i === config.steps.length - 1 ? "blocked" : s))
      );
      setStatus("duplicate_blocked");
      addLog("warn", hitl.duplicateLog);
      return;
    }

    setStepStates((prev) =>
      prev.map((s, i) =>
        i === hitl.gateIndex ? "done" : i === config.steps.length - 1 ? "active" : s
      )
    );
    addLog("info", "Webhook received APPROVE — checking Data Store...");

    const id = window.setTimeout(() => {
      setStoredIds((prev) => [...prev, hitl.approvalId]);
      setStepStates((prev) =>
        prev.map((s, i) => (i === config.steps.length - 1 ? "done" : s))
      );
      setStatus("completed");
      addLog("ok", hitl.approveLog);
    }, 520);
    timersRef.current.push(id);
  };

  if (typeof document === "undefined") return null;

  const badge = {
    idle: { label: "IDLE", cls: "border-border bg-secondary/60 text-muted-foreground" },
    running: { label: "RUNNING", cls: "border-primary/40 bg-primary/10 text-primary" },
    awaiting_hitl: {
      label: "AWAITING APPROVAL",
      cls: "border-amber-500/40 bg-amber-500/10 text-amber-400",
    },
    completed: {
      label: "COMPLETED",
      cls: "border-primary/50 bg-primary/15 text-primary",
    },
    rejected: {
      label: "REJECTED",
      cls: "border-red-500/40 bg-red-500/10 text-red-400",
    },
    duplicate_blocked: {
      label: "DUPLICATE BLOCKED",
      cls: "border-amber-500/40 bg-amber-500/10 text-amber-400",
    },
  }[status];

  const stepClass = (state: StepState | undefined) => {
    switch (state) {
      case "active":
        return "border-primary bg-primary/10 shadow-[0_0_18px_hsl(var(--primary)/0.25)]";
      case "done":
        return "border-primary/50 bg-primary/5";
      case "waiting":
        return "border-amber-500/60 bg-amber-500/10 animate-pulse";
      case "rejected":
        return "border-red-500/50 bg-red-500/10";
      case "blocked":
        return "border-amber-500/60 bg-amber-500/10";
      default:
        return "border-border bg-card/50";
    }
  };

  return createPortal(
    <AnimatePresence>
      {config && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${config.projectName} pipeline simulation`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[130] bg-black/65 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass w-full max-w-2xl max-h-[90vh] overflow-y-auto terminal-scrollbar rounded-2xl border-primary/35 shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-border/70 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="text-lg">{config.icon}</span>
                  <h3 className="text-base sm:text-lg font-bold leading-snug">
                    {config.projectName}
                  </h3>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-2 py-0.5 text-[10px] font-mono rounded-full border ${badge.cls}`}>
                    {badge.label}
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {config.category}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close pipeline simulator"
                className="p-1.5 rounded-lg border border-border bg-secondary/40 text-muted-foreground hover:text-foreground transition-colors shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              {/* Nodes */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {config.steps.map((step, idx) => {
                  const st = stepStates[idx];
                  return (
                    <div
                      key={step.title}
                      className={`rounded-xl border p-3 transition-all duration-300 ${stepClass(st)}`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-[10px] font-mono text-muted-foreground">
                          0{idx + 1}
                        </span>
                        {st === "done" && (
                          <CheckCircle2 size={13} className="text-primary shrink-0" />
                        )}
                        {st === "active" && (
                          <Play size={11} className="text-primary animate-pulse shrink-0" />
                        )}
                        {st === "waiting" && (
                          <ShieldCheck size={13} className="text-amber-400 shrink-0" />
                        )}
                        {st === "rejected" && (
                          <XCircle size={13} className="text-red-400 shrink-0" />
                        )}
                        {st === "blocked" && (
                          <AlertTriangle size={13} className="text-amber-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs font-semibold leading-tight">{step.title}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">
                        {step.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Optional Interactive HITL Gate */}
              {config.hitl &&
                (status === "awaiting_hitl" ||
                  status === "completed" ||
                  status === "duplicate_blocked") && (
                  <div className="rounded-xl border border-amber-500/35 bg-secondary/40 p-3.5 space-y-2">
                    <p className="text-[11px] font-mono text-amber-400 flex items-center gap-1.5">
                      <ShieldCheck size={13} />
                      <span>
                        {status === "awaiting_hitl"
                          ? "Human-in-the-Loop Approval Gate"
                          : `Idempotency Key: ${config.hitl.approvalId}`}
                      </span>
                    </p>
                    <p className="text-xs font-semibold">{config.hitl.promptTitle}</p>
                    <p className="text-[11px] text-muted-foreground whitespace-pre-line border-l-2 border-primary/40 pl-2.5 leading-relaxed">
                      {config.hitl.previewText}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {status === "awaiting_hitl" ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleHitlDecision("approve")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
                          >
                            <CheckCircle2 size={13} />
                            <span>Approve &amp; Publish</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleHitlDecision("reject")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 text-xs font-medium hover:bg-red-500/20 transition-colors"
                          >
                            <XCircle size={13} />
                            <span>Reject</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleHitlDecision("approve")}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-400 text-xs font-medium hover:bg-amber-500/20 transition-colors"
                        >
                          <AlertTriangle size={13} />
                          <span>Test Duplicate Click</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}

              {/* Console Log */}
              <div className="rounded-xl border border-border bg-background/75 p-3 font-mono text-[11px] space-y-1 max-h-[145px] overflow-y-auto terminal-scrollbar">
                {logs.map((entry, idx) => (
                  <div key={`${entry.time}-${idx}`} className="flex gap-2 leading-snug">
                    <span className="text-muted-foreground/60 shrink-0">[{entry.time}]</span>
                    <span
                      className={
                        entry.level === "ok"
                          ? "text-primary"
                          : entry.level === "warn"
                            ? "text-amber-400"
                            : entry.level === "err"
                              ? "text-red-400"
                              : "text-muted-foreground"
                      }
                    >
                      {entry.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Outcome Banner */}
              <div className="rounded-xl border border-primary/30 bg-primary/5 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-primary">
                  Outcome: <span className="text-foreground/90 font-normal">{config.outcome}</span>
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-5 py-3.5 border-t border-border/70 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startSimulation(config)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <RotateCcw size={12} />
                  <span>Re-run Pipeline</span>
                </button>
                {config.github && (
                  <a
                    href={config.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-xs text-muted-foreground transition-colors"
                  >
                    <Github size={13} />
                    <span>Source</span>
                  </a>
                )}
                {config.demo && (
                  <a
                    href={config.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-secondary/40 hover:border-primary/40 hover:text-primary text-xs text-muted-foreground transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>Live</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectPipelineModal;
