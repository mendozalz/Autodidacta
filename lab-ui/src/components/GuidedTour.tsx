import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";
import type { LogicTab } from "../data/logicNotations.ts";
import { TOUR_STEPS, TOUR_STORAGE_KEY, type ViewId } from "../data/tourSteps.ts";

interface GuidedTourProps {
  isOpen: boolean;
  stepIndex: number;
  onStepChange: (index: number) => void;
  onNavigate: (view: ViewId, logicTab?: LogicTab) => void;
  onClose: (completed: boolean) => void;
}

export function readTourCompleted(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(TOUR_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function writeTourCompleted(completed: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (completed) {
      window.localStorage.setItem(TOUR_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(TOUR_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota or privacy-mode restrictions.
  }
}

function clearTourHighlights(): void {
  const highlighted = document.querySelectorAll(".tour-target-active");
  highlighted.forEach((node) => node.classList.remove("tour-target-active"));
}

export function GuidedTour({
  isOpen,
  stepIndex,
  onStepChange,
  onNavigate,
  onClose,
}: GuidedTourProps) {
  const total = TOUR_STEPS.length;
  const clampedIndex = Math.min(Math.max(stepIndex, 0), Math.max(total - 1, 0));
  const step = TOUR_STEPS[clampedIndex];
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      headingRef.current?.focus();
    } else if (!isOpen && wasOpenRef.current) {
      const trigger = document.querySelector(".tour-trigger");
      if (trigger instanceof HTMLElement) {
        trigger.focus();
      }
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !step) {
      clearTourHighlights();
      return;
    }

    onNavigate(step.view, step.logicTab);

    let frameId = 0;
    let nestedFrameId = 0;

    frameId = window.requestAnimationFrame(() => {
      nestedFrameId = window.requestAnimationFrame(() => {
        clearTourHighlights();
        const target = document.querySelector(`[data-tour="${step.targetId}"]`);
        if (target instanceof HTMLElement) {
          target.classList.add("tour-target-active");
          const prefersReduced =
            typeof window.matchMedia === "function" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          target.scrollIntoView({
            behavior: prefersReduced ? "auto" : "smooth",
            block: "nearest",
          });
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(nestedFrameId);
      clearTourHighlights();
    };
  }, [isOpen, step, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing) return;

      if (event.key === "Escape") {
        onClose(false);
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          target.getAttribute("role") === "tab")
      ) {
        return;
      }

      if (event.key === "ArrowLeft" && clampedIndex > 0) {
        event.preventDefault();
        onStepChange(clampedIndex - 1);
      } else if (event.key === "ArrowRight" && clampedIndex < total - 1) {
        event.preventDefault();
        onStepChange(clampedIndex + 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, clampedIndex, total, onStepChange, onClose]);

  if (!isOpen || !step) return null;

  const isFirst = clampedIndex === 0;
  const isLast = clampedIndex === total - 1;

  return (
    <aside
      className="tour-card"
      role="region"
      aria-label="Guía rápida del laboratorio"
    >
      <p className="sr-only" role="status" aria-live="polite">
        {`Paso ${clampedIndex + 1} de ${total}: ${step.title}`}
      </p>

      <div className="tour-header">
        <span className="tour-step-meta">
          Paso {clampedIndex + 1} de {total}
        </span>
        <button
          type="button"
          className="tour-close"
          onClick={() => onClose(false)}
          aria-label="Cerrar guía"
        >
          <X size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <div className="tour-progress" aria-hidden="true">
        {TOUR_STEPS.map((item, idx) => (
          <span
            key={item.id}
            className={`tour-progress-seg ${idx <= clampedIndex ? "is-done" : ""}`}
          />
        ))}
      </div>

      <h2 ref={headingRef} tabIndex={-1} className="tour-title">
        {step.title}
      </h2>
      <p className="tour-body">{step.body}</p>
      <p className="tour-micro">{step.microAction}</p>

      <div className="tour-actions">
        <button
          type="button"
          className="btn"
          disabled={isFirst}
          onClick={() => onStepChange(clampedIndex - 1)}
        >
          <span>Anterior</span>
        </button>
        {isLast ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onClose(true)}
          >
            <Check size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Finalizar</span>
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onStepChange(clampedIndex + 1)}
          >
            <span>Siguiente</span>
          </button>
        )}
      </div>
    </aside>
  );
}
