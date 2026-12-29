import { useCallback, useEffect, useState } from "react";
import { repoData } from "virtual:autodidacta-data";
import { Sidebar, type ViewId } from "./components/Sidebar";
import { LogicWorkbench } from "./components/LogicWorkbench";
import { MatrixWorkbench } from "./components/MatrixWorkbench";
import { RoadmapView } from "./components/RoadmapView";
import {
  GuidedTour,
  readTourCompleted,
  writeTourCompleted,
} from "./components/GuidedTour";
import type { LogicTab, NotationId } from "./data/logicNotations.ts";

const THEME_STORAGE_KEY = "autodidacta.theme.v1";

function readInitialTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Ignore storage access errors.
  }
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  ) {
    return "dark";
  }
  return "light";
}

export function App() {
  const [view, setView] = useState<ViewId>("logic");
  const [logicTab, setLogicTab] = useState<LogicTab>("demorgan");
  const [notationId, setNotationId] = useState<NotationId>("formal");
  const [theme, setTheme] = useState<"light" | "dark">(readInitialTheme);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [tourCompleted, setTourCompleted] = useState<boolean>(() =>
    readTourCompleted(),
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors.
    }
  }, [theme]);

  const handleTourNavigate = useCallback(
    (nextView: ViewId, nextLogicTab?: LogicTab) => {
      setView(nextView);
      if (nextLogicTab) {
        setLogicTab(nextLogicTab);
      }
    },
    [],
  );

  const handleTourClose = useCallback((completed: boolean) => {
    setTourOpen(false);
    if (completed) {
      writeTourCompleted(true);
      setTourCompleted(true);
    }
  }, []);

  const handleToggleTour = useCallback(() => {
    if (tourOpen) {
      setTourOpen(false);
    } else {
      setTourStep(0);
      setTourOpen(true);
    }
  }, [tourOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "1") setView("logic");
      if (event.key === "2") setView("matrix");
      if (event.key === "3") setView("roadmap");
      if (event.key === "?") {
        event.preventDefault();
        handleToggleTour();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleToggleTour]);

  const totalModules = repoData.curriculum.modules.length;
  const verifiedCount = Object.values(repoData.progress.modules).filter(
    (m) => m.status === "verified" || m.status === "mastered",
  ).length;
  const wipActive = Object.values(repoData.progress.modules).filter(
    (m) => m.status === "in_progress",
  ).length;

  return (
    <div className="app-shell">
      <Sidebar
        activeView={view}
        onSelect={setView}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
        tourOpen={tourOpen}
        tourCompleted={tourCompleted}
        onOpenTour={handleToggleTour}
        wipActive={wipActive}
        wipLimit={repoData.progress.active_wip_limit}
        verifiedCount={verifiedCount}
        totalModules={totalModules}
      />
      <main className={`main ${tourOpen ? "has-tour-open" : ""}`}>
        <div hidden={view !== "logic"}>
          <LogicWorkbench
            activeTab={logicTab}
            onSelectTab={setLogicTab}
            notationId={notationId}
            onSelectNotation={setNotationId}
          />
        </div>
        <div hidden={view !== "matrix"}>
          <MatrixWorkbench />
        </div>
        <div hidden={view !== "roadmap"}>
          <RoadmapView />
        </div>
      </main>
      <GuidedTour
        isOpen={tourOpen}
        stepIndex={tourStep}
        currentView={view}
        currentLogicTab={logicTab}
        onStepChange={setTourStep}
        onNavigate={handleTourNavigate}
        onClose={handleTourClose}
      />
    </div>
  );
}
