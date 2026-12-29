import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";

type Mode = "predict" | "reactive";

export function MatrixWorkbench() {
  const [mode, setMode] = useState<Mode>("predict");
  const [w00, setW00] = useState(1);
  const [w01, setW01] = useState(3);
  const [w10, setW10] = useState(-2);
  const [w11, setW11] = useState(4);
  const [x0, setX0] = useState(2);
  const [x1, setX1] = useState(-1);
  const [b0, setB0] = useState(0);
  const [b1, setB1] = useState(1);

  const [guessY0, setGuessY0] = useState("");
  const [guessY1, setGuessY1] = useState("");
  const [checked, setChecked] = useState(false);

  const y0 = w00 * x0 + w01 * x1 + b0;
  const y1 = w10 * x0 + w11 * x1 + b1;

  const y0Ok = guessY0.trim() !== "" && Number(guessY0) === y0;
  const y1Ok = guessY1.trim() !== "" && Number(guessY1) === y1;

  const parseNum = (raw: string): number => {
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  };

  const resetBase = () => {
    setW00(1);
    setW01(3);
    setW10(-2);
    setW11(4);
    setX0(2);
    setX1(-1);
    setB0(0);
    setB1(1);
    setGuessY0("");
    setGuessY1("");
    setChecked(false);
  };

  const applyPerturbation = () => {
    setW01(5);
    setChecked(false);
    setMode("reactive");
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
          Cada fila de W define una dirección y mide cuánto se alinea con x (proyección escalar
          escalada por ||wᵢ||). El sesgo b desplaza el resultado. Trabaja primero en modo
          predicción y después experimenta valores en modo reactivo.
        </p>
      </header>

      <div className="tablist" role="tablist" aria-label="Modo de la rejilla matricial">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "predict"}
          className="tab-btn"
          onClick={() => setMode("predict")}
        >
          Predicción a mano
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "reactive"}
          className="tab-btn"
          onClick={() => setMode("reactive")}
        >
          Flujo reactivo
        </button>
      </div>

      <section className="card">
        <div className="matrix-layout">
          <div className="matrix-group">
            <span className="matrix-label">W (2×2)</span>
            <div className="matrix-grid matrix-2x2">
              <label className="num-cell">
                <span className="num-index">w₀₀</span>
                <input
                  className="num-input"
                  type="number"
                  value={w00}
                  onChange={(e) => {
                    setW00(parseNum(e.target.value));
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">w₀₁</span>
                <input
                  className={`num-input ${w01 === 5 ? "highlight" : ""}`}
                  type="number"
                  value={w01}
                  onChange={(e) => {
                    setW01(parseNum(e.target.value));
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">w₁₀</span>
                <input
                  className="num-input"
                  type="number"
                  value={w10}
                  onChange={(e) => {
                    setW10(parseNum(e.target.value));
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">w₁₁</span>
                <input
                  className="num-input"
                  type="number"
                  value={w11}
                  onChange={(e) => {
                    setW11(parseNum(e.target.value));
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
                  value={x0}
                  onChange={(e) => {
                    setX0(parseNum(e.target.value));
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">x₁</span>
                <input
                  className="num-input"
                  type="number"
                  value={x1}
                  onChange={(e) => {
                    setX1(parseNum(e.target.value));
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
                  value={b0}
                  onChange={(e) => {
                    setB0(parseNum(e.target.value));
                    setChecked(false);
                  }}
                />
              </label>
              <label className="num-cell">
                <span className="num-index">b₁</span>
                <input
                  className="num-input"
                  type="number"
                  value={b1}
                  onChange={(e) => {
                    setB1(parseNum(e.target.value));
                    setChecked(false);
                  }}
                />
              </label>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          {mode === "predict" ? (
            <>
              <div className="btn-row">
                <label className="num-cell">
                  <span className="num-index">Tu predicción y₀</span>
                  <input
                    className="num-input"
                    style={{ width: 96 }}
                    type="number"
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
                    className="num-input"
                    style={{ width: 96 }}
                    type="number"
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
                  className="btn btn-primary"
                  style={{ alignSelf: "flex-end" }}
                  onClick={() => setChecked(true)}
                >
                  <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Comprobar</span>
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ alignSelf: "flex-end" }}
                  onClick={resetBase}
                >
                  <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Reiniciar</span>
                </button>
              </div>
              {checked && (
                <div
                  className={`feedback-note ${y0Ok && y1Ok ? "positive" : "negative"}`}
                  style={{ marginTop: 16 }}
                >
                  {y0Ok && y1Ok
                    ? `Correcto: y = [${y0}, ${y1}]. Cambia a Flujo reactivo y prueba la perturbación w₀₁ = 5.`
                    : `Resultado real pendiente de ajustar: y₀ es ${y0Ok ? "correcto" : "incorrecto"}, y₁ es ${y1Ok ? "correcto" : "incorrecto"}. Revisa fila por columna en papel.`}
                </div>
              )}
            </>
          ) : (
            <>
              <div className="btn-row" style={{ marginBottom: 16 }}>
                <div className="num-cell">
                  <span className="num-index">y₀</span>
                  <div className="num-output">{y0}</div>
                </div>
                <div className="num-cell">
                  <span className="num-index">y₁</span>
                  <div className="num-output">{y1}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ alignSelf: "flex-end" }}
                  onClick={applyPerturbation}
                >
                  Perturbar w₀₁: 3 → 5
                </button>
                <button
                  type="button"
                  className="btn"
                  style={{ alignSelf: "flex-end" }}
                  onClick={resetBase}
                >
                  <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>Restaurar ejemplo base</span>
                </button>
              </div>
              <div className="step-list">
                <div className="step-row">
                  y₀ = ({w00})({x0}) + ({w01})({x1}) + ({b0}) = {w00 * x0} + {w01 * x1} + {b0} ={" "}
                  {y0}
                </div>
                <div className="step-row">
                  y₁ = ({w10})({x0}) + ({w11})({x1}) + ({b1}) = {w10 * x0} + {w11 * x1} + {b1} ={" "}
                  {y1}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
