import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

interface FullScreenSectionViewProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  count?: number;
  children: ReactNode;
}

const FullScreenSectionView = ({
  isOpen,
  onClose,
  title,
  subtitle,
  count,
  children,
}: FullScreenSectionViewProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="fixed inset-0 z-[120] bg-background/95 backdrop-blur-xl flex flex-col overflow-hidden"
        >
          {/* Sticky Top Bar */}
          <header className="shrink-0 border-b border-border bg-card/70 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-secondary/60 hover:border-primary/40 hover:text-primary text-sm font-medium text-foreground transition-colors shrink-0"
                >
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg sm:text-xl font-bold truncate">
                      <span className="text-primary mr-1.5">●</span>
                      {title}
                    </h2>
                    {typeof count === "number" && (
                      <span className="px-2 py-0.5 text-[11px] font-mono rounded-full border border-primary/30 bg-primary/10 text-primary shrink-0">
                        {count}
                      </span>
                    )}
                  </div>
                  {subtitle && (
                    <p className="text-xs text-muted-foreground truncate hidden sm:block">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              <span className="hidden md:inline-block text-[11px] font-mono text-muted-foreground shrink-0">
                Press Esc to go back
              </span>
            </div>
          </header>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto grid-bg">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-16">
              {children}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default FullScreenSectionView;
