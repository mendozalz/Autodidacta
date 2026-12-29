import { repoData } from "virtual:autodidacta-data";
import { resolveLessonBrief } from "../data/lessonBrief.ts";

interface LessonBriefProps {
  moduleId: string;
}

const TYPE_LABELS: Readonly<Record<string, string>> = {
  video: "Video",
  paper: "Paper",
  interactive: "Interactivo",
  article: "Artículo",
  book_chapter: "Libro",
  exercise: "Ejercicio",
  tool: "Herramienta",
};

const COST_LABELS: Readonly<Record<string, string>> = {
  free: "Gratis",
  freemium: "Freemium",
  paid: "De pago",
};

export function LessonBrief({ moduleId }: LessonBriefProps) {
  const resolved = resolveLessonBrief(
    moduleId,
    repoData.curriculum.modules,
    repoData.resources,
  );
  if (!resolved) return null;

  const { brief, contrastResources } = resolved;

  return (
    <details className="brief-disclosure">
      <summary className="brief-summary">
        <span>Ficha de la lección: para qué sirve, carreras y contraste externo</span>
      </summary>

      <div className="brief-body">
        <p className="brief-overview">{brief.overview}</p>

        <div className="brief-section">
          <h2 className="brief-heading">Qué aprenderás</h2>
          <ul className="brief-list">
            {brief.learning_outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="brief-grid">
          <div className="brief-section">
            <h2 className="brief-heading">Para qué sirve en la vida real</h2>
            <ul className="brief-list">
              {brief.real_world_applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="brief-section">
            <h2 className="brief-heading">Carreras y roles que abarca</h2>
            <ul className="brief-tags" aria-label="Carreras y roles">
              {brief.careers.map((career) => (
                <li key={career} className="brief-tag">
                  {career}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {contrastResources.length > 0 && (
          <div className="brief-section">
            <h2 className="brief-heading">Videos y fuentes externas de contraste</h2>
            <ul className="brief-contrast-list">
              {contrastResources.map((res) => (
                <li key={res.id} className="brief-contrast-item">
                  <div className="brief-contrast-meta">
                    <span>{res.id}</span>{" "}
                    <span>{TYPE_LABELS[res.type] ?? res.type}</span>{" "}
                    <span>{COST_LABELS[res.cost] ?? res.cost}</span>
                    {typeof res.time_estimate_min === "number" && (
                      <>
                        {" "}
                        <span>{res.time_estimate_min} min</span>
                      </>
                    )}
                  </div>
                  <a
                    className="resource-link"
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {res.title}
                    <span className="sr-only"> (se abre en nueva pestaña)</span>
                  </a>
                  <span className="stat-sub">{res.author}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="brief-trap-grid">
          <div className="brief-trap-box">
            <h2 className="framing-label no-margin">Trampa común en producción</h2>
            <p className="framing-text">{brief.production_trap}</p>
          </div>
          <div className="brief-trap-box brief-signal-box">
            <h2 className="brief-signal-label no-margin">Señal real de dominio</h2>
            <p className="framing-text">{brief.mastery_signal}</p>
          </div>
        </div>
      </div>
    </details>
  );
}
