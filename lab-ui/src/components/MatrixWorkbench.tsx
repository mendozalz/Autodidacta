import { useRef, useState, type KeyboardEvent } from "react";
import { Check, RotateCcw } from "lucide-react";
import { MATRIX_REFERENCES } from "../data/logicNotations.ts";
import { LessonBrief } from "./LessonBrief";

type Mode = "predict" | "reactive";

const TOL = 1e-6;
const MODE_TABS: readonly { readonly id: Mode; readonly label: string }[] = [
  { id: "predict", label: "Predicción a mano" },
  { id: "reactive", label: "Flujo reactivo" },
];

function parseFinite(raw: string): number {
  if (raw.trim() === "") return 0;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
}

function approxEqual(rawGuess: string, expected: number): boolean {
  if (rawGuess.trim() === "") return false;
  const parsed = Number(rawGuess);
  if (!Number.isFinite(parsed)) return false;
  return Math.abs(parsed - expected) <= TOL;
}

function formatNum(value: number): string {
  if (!Number.isFinite(value)) return String(value);
  if (Math.abs(value) < TOL) return "0";
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(6).replace(/\.?0+$/, "");
}

export function MatrixWorkbench() {
  const [mode, setMode] = useState<Mode>("predict");
  const tabRefs = useRef<Partial<Record<Mode, HTMLButtonElement | null>>>({});

  const [w00Str, setW00Str] = useState("1");
  const [w01Str, setW01Str] = useState("3");
  const [w10Str, setW10Str] = useState("-2");
  const [w11Str, setW11Str] = useState("4");
  const [x0Str, setX0Str] = useState("2");
  const [x1Str, setX1Str] = useState("-1");
  const [b0Str, setB0Str] = useState("0");
  const [b1Str, setB1Str] = useState("1");
  const [perturbed, setPerturbed] = useState(false);

  const [guessY0, setGuessY0] = useState("");
  const [guessY1, setGuessY1] = useState("");
  const [checked, setChecked] = useState(false);

  const w00 = parseFinite(w00Str);
  const w01 = parseFinite(w01Str);
  const w10 = parseFinite(w10Str);
  const w11 = parseFinite(w11Str);
  const x0 = parseFinite(x0Str);
  const x1 = parseFinite(x1Str);
  const b0 = parseFinite(b0Str);
  const b1 = parseFinite(b1Str);

  const y0 = w00 * x0 + w01 * x1 + b0;
  const y1 = w10 * x0 + w11 * x1 + b1;

  const canCheck =
    guessY0.trim() !== "" &&
    guessY1.trim() !== "" &&
    Number.isFinite(Number(guessY0)) &&
    Number.isFinite(Number(guessY1));

  const y0Ok = approxEqual(guessY0, y0);
  const y1Ok = approxEqual(guessY1, y1);

  const resetBase = () => {
    setW00Str("1");
    setW01Str("3");
    setW10Str("-2");
    setW11Str("4");
    setX0Str("2");
    setX1Str("-1");
    setB0Str("0");
    setB1Str("1");
    setPerturbed(false);
    setGuessY0("");
    setGuessY1("");
    setChecked(false);
  };

  const applyPerturbation = () => {
    const nextVal = w01 === 5 ? 3 : 5;
    setW01Str(String(nextVal));
    setPerturbed(nextVal !== 3);
    setChecked(false);
    setMode("reactive");
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % MODE_TABS.length;
    if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + MODE_TABS.length) % MODE_TABS.length;
    if (event.key === "Home") nextIdx = 0;
    if (event.key === "End") nextIdx = MODE_TABS.length - 1;
    if (nextIdx === null) return;
    const nextItem = MODE_TABS[nextIdx];
    if (!nextItem) return;
    event.preventDefault();
    setMode(nextItem.id);
    tabRefs.current[nextItem.id]?.focus();
  };

  return (
    <div className="content">
      <header className="page-header">
        <div className="page-meta-row">
          <span>P2-E2-M01</span>
          <span>Etapa E2</span>
          <span>AI by Hand</span>
        </div>
        <h1 className="page-title">Capa lineal mínima: y = Wx + b</h1>
        <p className="page-subtitle">
          Cuando wᵢ ≠ 0 y x ≠ 0, el producto punto wᵢᵀx = ||wᵢ|| ||x|| cos(θ) mide la alineación
          con x escalada por ||wᵢ|| (si wᵢ = 0 o x = 0, el producto es 0). Equivalentemente, Wx
          combina linealmente las columnas de W con pesos x₀ y x₁; el sesgo b desplaza el
          resultado. Trabaja primero en modo predicción y después experimenta valores en modo
          reactivo.
        </p>
      </header>

      <LessonBrief moduleId="P2-E2-M01" />

      <div className="tablist" role="tablist" aria-label="Modo de la rejilla matricial">
        {MODE_TABS.map((item, idx) => {
          const selected = mode === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              id={`matrix-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="matrix-panel"
              tabIndex={selected ? 0 : -1}
              className="tab-btn"
              onClick={() => setMode(item.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <section
        id="matrix-panel"
        role="tabpanel"
        aria-labelledby={`matrix-tab-${mode}`}
        className="card"
        data-tour="matrix-workbench"
      >
        <div className="matrix-layout">
          <div className="matrix-group">
            <span className="matrix-label">W (2×2)</span>
            <div className="matrix-grid matrix-2x2">
              <label className="num-cell">
                <span className="num-index">w₀₀</span>
                <input
                  className="num-input"
                  type="number"
                  step="any"
                  value={w00Str}
                  onChange={(e) => {
                    setW00Str(e.target.value);
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">w₀₁</span>
                <input
                  className={`num-input ${perturbed ? "highlight" : ""}`}
                  type="number"
                  step="any"
                  value={w01Str}
                  onChange={(e) => {
                    setW01Str(e.target.value);
                    setPerturbed(false);
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">w₁₀</span>
                <input
                  className="num-input"
                  type="number"
                  step="any"
                  value={w10Str}
                  onChange={(e) => {
                    setW10Str(e.target.value);
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">w₁₁</span>
                <input
                  className="num-input"
                  type="number"
                  step="any"
                  value={w11Str}
                  onChange={(e) => {
                    setW11Str(e.target.value);
                    setChecked(false);
                  }}
                />
              </label>
            </div>
          </div>

          <span className="matrix-op" aria-hidden="true">
            ×
          </span>

          <div className="matrix-group">
            <span className="matrix-label">x (2×1)</span>
            <div className="matrix-grid matrix-col">
              <label className="num-cell">
                <span className="num-index">x₀</span>
                <input
                  className="num-input"
                  type="number"
                  step="any"
                  value={x0Str}
                  onChange={(e) => {
                    setX0Str(e.target.value);
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">x₁</span>
                <input
                  className="num-input"
                  type="number"
                  step="any"
                  value={x1Str}
                  onChange={(e) => {
                    setX1Str(e.target.value);
                    setChecked(false);
                  }}
                />
              </label>
            </div>
          </div>

          <span className="matrix-op" aria-hidden="true">
            +
          </span>

          <div className="matrix-group">
            <span className="matrix-label">b (2×1)</span>
            <div className="matrix-grid matrix-col">
              <label className="num-cell">
                <span className="num-index">b₀</span>
                <input
                  className="num-input"
                  type="number"
                  step="any"
                  value={b0Str}
                  onChange={(e) => {
                    setB0Str(e.target.value);
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">b₁</span>
                <input
                  className="num-input"
                  type="number"
                  step="any"
                  value={b1Str}
                  onChange={(e) => {
                    setB1Str(e.target.value);
                    setChecked(false);
                  }}
                />
              </label>
            </div>
          </div>
        </div>
        <p className="scroll-hint">Desliza horizontalmente la rejilla si la pantalla es estrecha.</p>

        <div className="spaced-top-5">
          {mode === "predict" ? (
            <>
              <div className="btn-row">
                <label className="num-cell">
                  <span className="num-index">Tu predicción y₀</span>
                  <input
                    className="num-input num-input-wide"
                    type="number"
                    step="any"
                    value={guessY0}
                    placeholder="?"
                    onChange={(e) => {
                      setGuessY0(e.target.value);
                      setChecked(false);
                    }}
                  />
                </label>
                <label className="num-cell">
                  <span className="num-index">Tu predicción y₁</span>
                  <input
                    className="num-input num-input-wide"
                    type="number"
                    step="any"
                    value={guessY1}
                    placeholder="?"
                    onChange={(e) => {
                      setGuessY1(e.target.value);
                      setChecked(false);
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="btn btn-primary align-end"
                  disabled={!canCheck}
                  onClick={() => setChecked(true)}
                >
                  <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Comprobar</span>
                </button>
                <button
                  type="button"
                  className="btn align-end"
                  onClick={resetBase}
                >
                  <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Reiniciar</span>
                </button>
              </div>
              {checked && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`feedback-note spaced-top-4 ${y0Ok && y1Ok ? "positive" : "negative"}`}
                >
                  {y0Ok && y1Ok
                    ? `Correcto: y = [${formatNum(y0)}, ${formatNum(y1)}]. Cambia a Flujo reactivo y prueba la perturbación de w₀₁.`
                    : `Resultado pendiente de ajustar: y₀ es ${y0Ok ? "correcto" : "incorrecto"}, y₁ es ${y1Ok ? "correcto" : "incorrecto"}. Revisa fila por columna en papel.`}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="btn-row spaced-bottom-4">
                <div className="num-cell">
                  <span className="num-index">y₀</span>
                  <div className="num-output">{formatNum(y0)}</div>
                </div>
                <div className="num-cell">
                  <span className="num-index">y₁</span>
                  <div className="num-output">{formatNum(y1)}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary align-end"
                  onClick={applyPerturbation}
                >
                  {w01 === 5
                    ? "Restaurar w₀₁: 5 a 3"
                    : `Perturbar w₀₁: ${formatNum(w01)} a 5`}
                </button>
                <button
                  type="button"
                  className="btn align-end"
                  onClick={resetBase}
                >
                  <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Restaurar ejemplo base</span>
                </button>
              </div>
              <div className="step-list">
                <div className="step-row">
                  y₀ = ({formatNum(w00)})({formatNum(x0)}) + ({formatNum(w01)})({formatNum(x1)}) + (
                  {formatNum(b0)}) = {formatNum(w00 * x0)} + {formatNum(w01 * x1)} +{" "}
                  {formatNum(b0)} = {formatNum(y0)}
                </div>
                <div className="step-row">
                  y₁ = ({formatNum(w10)})({formatNum(x0)}) + ({formatNum(w11)})({formatNum(x1)}) + (
                  {formatNum(b1)}) = {formatNum(w10 * x0)} + {formatNum(w11 * x1)} +{" "}
                  {formatNum(b1)} = {formatNum(y1)}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <details className="refs-disclosure">
        <summary className="refs-summary">
          Fuentes académicas y especificaciones primarias ({MATRIX_REFERENCES.length})
        </summary>
        <ul className="refs-list">
          {MATRIX_REFERENCES.map((ref) => (
            <li key={ref.id} className="refs-item">
              <div className="refs-head">
                <a
                  className="resource-link"
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {ref.title}
                  <span className="sr-only"> (se abre en nueva pestaña)</span>
                </a>
                <span className="refs-source">{ref.source}</span>
              </div>
              <p className="refs-scope">{ref.scope}</p>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
