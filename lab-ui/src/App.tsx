import { useEffect, useState } from "react";
import { repoData } from "virtual:autodidacta-data";
import { Sidebar, type ViewId } from "./components/Sidebar";
import { LogicWorkbench } from "./components/LogicWorkbench";
import { MatrixWorkbench } from "./components/MatrixWorkbench";
import { RoadmapView } from "./components/RoadmapView";

export function App() {
  const [view, setView] = useState<ViewId>("logic");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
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
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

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
        onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
        wipActive={wipActive}
        wipLimit={repoData.progress.active_wip_limit}
        verifiedCount={verifiedCount}
        totalModules={totalModules}
      />
      <main className="main">
        {view === "logic" && <LogicWorkbench />}
        {view === "matrix" && <MatrixWorkbench />}
        {view === "roadmap" && <RoadmapView />}
      </main>
    </div>
  );
}
