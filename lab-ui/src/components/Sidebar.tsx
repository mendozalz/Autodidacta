import { Binary, Grid2x2, Map, Moon, Sun } from "lucide-react";

export type ViewId = "logic" | "matrix" | "roadmap";

interface SidebarProps {
  activeView: ViewId;
  onSelect: (view: ViewId) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  wipActive: number;
  wipLimit: number;
  verifiedCount: number;
  totalModules: number;
}

const NAV_ITEMS: { id: ViewId; label: string; key: string; icon: typeof Binary }[] = [
  { id: "logic", label: "Lógica P1-E1-M01", key: "1", icon: Binary },
  { id: "matrix", label: "Álgebra P2-E2-M01", key: "2", icon: Grid2x2 },
  { id: "roadmap", label: "Ruta y progreso", key: "3", icon: Map },
];

export function Sidebar({
  activeView,
  onSelect,
  theme,
  onToggleTheme,
  wipActive,
  wipLimit,
  verifiedCount,
  totalModules,
}: SidebarProps) {
  return (
    <aside className="sidebar" aria-label="Navegación principal">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          A0
        </span>
        <span className="brand-name">Autodidacta</span>
      </div>

      <div className="nav-section-label">Mesa de trabajo</div>
      <nav className="nav-list" aria-label="Vistas del laboratorio">
        {NAV_ITEMS.map(({ id, label, key, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className="nav-item"
            aria-current={activeView === id ? "page" : undefined}
            onClick={() => onSelect(id)}
          >
            <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
            <span className="nav-label">{label}</span>
            <span className="keycap" aria-hidden="true">
              {key}
            </span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <dl className="status-summary">
          <dt>WIP activo</dt>
          <dd>
            {wipActive}/{wipLimit}
          </dd>
          <dt>Verificados</dt>
          <dd>
            {verifiedCount}/{totalModules}
          </dd>
        </dl>
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={theme === "light" ? "Activar tema oscuro" : "Activar tema claro"}
        >
          {theme === "light" ? (
            <>
              <Moon size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Tema oscuro</span>
            </>
          ) : (
            <>
              <Sun size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Tema claro</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
