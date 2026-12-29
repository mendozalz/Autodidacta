import { useState } from "react";
import { repoData } from "virtual:autodidacta-data";

const STATUS_LABELS: Record<string, string> = {
  locked: "Bloqueado",
  available: "Disponible",
  in_progress: "En curso",
  paused: "En pausa",
  verified: "Verificado",
  mastered: "Dominado",
};

export function RoadmapView() {
  const [pillarFilter, setPillarFilter] = useState<string>("ALL");

  const { curriculum, progress, evidence, resources, inboxCount } = repoData;
  const totalModules = curriculum.modules.length;
  const verifiedCount = Object.values(progress.modules).filter(
    (m) => m.status === "verified" || m.status === "mastered",
  ).length;
  const activeCount = Object.values(progress.modules).filter(
    (m) => m.status === "in_progress",
  ).length;
  const verifiedEvidence = evidence.entries.filter((e) => e.status === "verified").length;

  const filteredModules =
    pillarFilter === "ALL"
      ? curriculum.modules
      : curriculum.modules.filter((m) => m.pillar === pillarFilter);

  return (
    <div className="content">
      <header className="page-header">
        <div className="page-meta-row">
          <span>YAML en vivo</span>
          <span>Ritmo {progress.student_profile.pace_mode}</span>
          <span>Inbox {inboxCount}/5</span>
        </div>
        <h1 className="page-title">Ruta de aprendizaje y progreso</h1>
        <p className="page-subtitle">
          Datos leídos en vivo desde <code>curriculum.yaml</code>, <code>progress.yaml</code> y{" "}
          <code>evidence_log.yaml</code>.
        </p>
      </header>

      <section className="stat-row" aria-label="Resumen de avance">
        <article className="stat-card">
          <span className="stat-label">Módulos verificados</span>
          <span className="stat-figure">
            {verifiedCount}/{totalModules}
          </span>
          <span className="stat-sub">Incluye E0 completados</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">Evidencias verificadas</span>
          <span className="stat-figure">{verifiedEvidence}</span>
          <span className="stat-sub">Registro en evidence_log.yaml</span>
        </article>
        <article className="stat-card">
          <span className="stat-label">WIP activo</span>
          <span className="stat-figure">
            {activeCount}/{progress.active_wip_limit}
          </span>
          <span className="stat-sub">Límite para mantener foco</span>
        </article>
      </section>

      <div className="split-grid">
        <section className="card">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <h2 className="card-title" style={{ margin: 0 }}>
              Módulos ({filteredModules.length})
            </h2>
            <div className="filter-row" role="group" aria-label="Filtrar por pilar">
              {["ALL", ...curriculum.pillars.map((p) => p.id)].map((pid) => (
                <button
                  key={pid}
                  type="button"
                  className="filter-chip"
                  aria-pressed={pillarFilter === pid}
                  onClick={() => setPillarFilter(pid)}
                >
                  {pid === "ALL" ? "Todos" : pid}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table className="draft-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Módulo</th>
                  <th>Etapa</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {filteredModules.map((mod) => {
                  const st = progress.modules[mod.id]?.status ?? "locked";
                  return (
                    <tr key={mod.id}>
                      <td className="mono">{mod.id}</td>
                      <td>
                        <div>{mod.title}</div>
                        {mod.content_ready && (
                          <div className="page-meta" style={{ marginTop: 2 }}>
                            Contenido listo
                          </div>
                        )}
                      </td>
                      <td className="mono">{mod.curriculum_stage}</td>
                      <td style={{ whiteSpace: "nowrap" }}>
                        <span className={`status-text ${st}`}>
                          {STATUS_LABELS[st] ?? st}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <section className="card">
            <h2 className="card-title">Evidencias recientes</h2>
            <div className="evidence-list" style={{ marginTop: 12 }}>
              {[...evidence.entries]
                .reverse()
                .slice(0, 5)
                .map((ev) => (
                  <article key={ev.id} className="evidence-item">
                    <div className="evidence-meta">
                      <span>{ev.id}</span>
                      <span>{ev.module_id}</span>
                      <span>{ev.date}</span>
                    </div>
                    <p className="card-desc">{ev.objective_proof}</p>
                  </article>
                ))}
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">Recursos semilla ({resources.length})</h2>
            <div className="evidence-list" style={{ marginTop: 12 }}>
              {resources.map((res) => (
                <article key={res.id} className="evidence-item">
                  <div className="evidence-meta">
                    <span>{res.id}</span>
                    <span>{res.cost}</span>
                    <span>{res.status}</span>
                  </div>
                  <a
                    className="resource-link"
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {res.title}
                  </a>
                  <span className="stat-sub">{res.author}</span>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
