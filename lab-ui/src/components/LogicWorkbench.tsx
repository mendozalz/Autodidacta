import { useState } from "react";
import { RotateCcw, Check } from "lucide-react";

type LogicTab = "demorgan" | "implication" | "quantifiers" | "code";
type GuessValue = boolean | null;

const TWO_VAR_ROWS: readonly { a: boolean; b: boolean; idx: string }[] = [
  { idx: "00", a: true, b: true },
  { idx: "01", a: true, b: false },
  { idx: "10", a: false, b: true },
  { idx: "11", a: false, b: false },
];

const INITIAL_USERS = [
  { id: "ana", name: "Ana", sessions: 2 },
  { id: "luis", name: "Luis", sessions: 1 },
  { id: "mara", name: "Mara", sessions: 1 },
  { id: "diego", name: "Diego", sessions: 2 },
];

const LOGIC_STUB = `export interface AccessInput {
  readonly estaAutenticado: boolean;
  readonly esAdmin: boolean;
  readonly tienePermiso: boolean;
}

export function canAccessNegated(input: AccessInput): boolean
export function implies(a: boolean, b: boolean): boolean
export function contrapositive(a: boolean, b: boolean): boolean
export function everyUserHasActiveSession(users: readonly UserSession[]): boolean
export function negatedEveryUserHasActiveSession(users: readonly UserSession[]): boolean
export function describeValue(value: string | number | boolean): string`;

function fmtBool(v: boolean): string {
  return v ? "V" : "F";
}

function cycleGuess(current: GuessValue): GuessValue {
  if (current === null) return true;
  if (current === true) return false;
  return null;
}

function guessText(value: GuessValue): string {
  if (value === null) return "—";
  return value ? "V" : "F";
}

function guessClass(
  value: GuessValue,
  checked: boolean,
  expected: boolean,
): string {
  if (!checked) {
    if (value === true) return "cell-toggle selected-true";
    if (value === false) return "cell-toggle selected-false";
    return "cell-toggle";
  }
  return value === expected ? "cell-toggle is-correct" : "cell-toggle is-wrong";
}

export function LogicWorkbench() {
  const [tab, setTab] = useState<LogicTab>("demorgan");

  // De Morgan 2-var state
  const [dmLeft, setDmLeft] = useState<GuessValue[]>([null, null, null, null]);
  const [dmRight, setDmRight] = useState<GuessValue[]>([null, null, null, null]);
  const [dmChecked, setDmChecked] = useState(false);
  const [showCommonTrap, setShowCommonTrap] = useState(false);

  // De Morgan 3-var interactive explorer
  const [auth, setAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasPerm, setHasPerm] = useState(true);

  // Implication state
  const [impRows, setImpRows] = useState<GuessValue[]>([null, null, null, null]);
  const [contraRows, setContraRows] = useState<GuessValue[]>([null, null, null, null]);
  const [convRows, setConvRows] = useState<GuessValue[]>([null, null, null, null]);
  const [impChecked, setImpChecked] = useState(false);

  // Quantifier simulator
  const [users, setUsers] = useState(INITIAL_USERS);
  const [quantAnswer, setQuantAnswer] = useState<string | null>(null);

  const dmAllFilled =
    dmLeft.every((v) => v !== null) && dmRight.every((v) => v !== null);
  const dmScore = TWO_VAR_ROWS.reduce((acc, row, i) => {
    const exp = !(row.a && row.b);
    return acc + (dmLeft[i] === exp ? 1 : 0) + (dmRight[i] === exp ? 1 : 0);
  }, 0);

  const orig3 = !(auth && (isAdmin || hasPerm));
  const deMorgan3 = !auth || (!isAdmin && !hasPerm);

  const impAllFilled =
    impRows.every((v) => v !== null) &&
    contraRows.every((v) => v !== null) &&
    convRows.every((v) => v !== null);
  const impScore = TWO_VAR_ROWS.reduce((acc, row, i) => {
    const eImp = !row.a || row.b;
    const eContra = row.b || !row.a;
    const eConv = !row.b || row.a;
    return (
      acc +
      (impRows[i] === eImp ? 1 : 0) +
      (contraRows[i] === eContra ? 1 : 0) +
      (convRows[i] === eConv ? 1 : 0)
    );
  }, 0);

  const everyActive = users.every((u) => u.sessions >= 1);
  const someInactive = users.some((u) => u.sessions === 0);

  const toggleUserSessions = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, sessions: u.sessions > 0 ? 0 : 1 } : u,
      ),
    );
  };

  const resetDeMorgan = () => {
    setDmLeft([null, null, null, null]);
    setDmRight([null, null, null, null]);
    setDmChecked(false);
    setShowCommonTrap(false);
  };

  const resetImplication = () => {
    setImpRows([null, null, null, null]);
    setContraRows([null, null, null, null]);
    setConvRows([null, null, null, null]);
    setImpChecked(false);
  };

  return (
    <div className="content">
      <header className="page-header">
        <div className="page-meta-row">
          <span>P1-E1-M01</span>
          <span>Etapa E1</span>
          <span>Desde cero</span>
        </div>
        <h1 className="page-title">Proposiciones, cuantificadores y pruebas</h1>
        <p className="page-subtitle">
          Aprende lógica formal desde cero con intuición visual y ejemplos reales de TypeScript.
          Primero entiendes la idea, luego pruebas cada fila a mano y solo al final pasas al código.
        </p>
      </header>

      <section className="framing-grid" aria-label="Encuadre pedagógico Einstickman">
        <article className="framing-item">
          <span className="framing-label">01 Motivación</span>
          <p className="framing-text">
            Muchos bugs en React Native y APIs nacen de negar mal un <code>if</code>, invertir
            un filtro <code>.every()</code> o confundir una condición necesaria con una suficiente.
          </p>
        </article>
        <article className="framing-item">
          <span className="framing-label">02 Intuición</span>
          <p className="framing-text">
            En De Morgan piensa en dos interruptores: negar una serie (<code>&&</code>) pide que
            falle al menos uno (<code>||</code>). La implicación funciona como una promesa.
          </p>
        </article>
        <article className="framing-item">
          <span className="framing-label">03 Ruptura de hipótesis</span>
          <p className="framing-text">
            No memorices la regla: busca siempre la fila exacta donde una suposición falsa se
            rompe. Un solo contraejemplo basta para derribarla.
          </p>
        </article>
      </section>

      <div className="tablist" role="tablist" aria-label="Laboratorios de lógica">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "demorgan"}
          className="tab-btn"
          onClick={() => setTab("demorgan")}
        >
          De Morgan
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "implication"}
          className="tab-btn"
          onClick={() => setTab("implication")}
        >
          Implicación
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "quantifiers"}
          className="tab-btn"
          onClick={() => setTab("quantifiers")}
        >
          Cuantificadores
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "code"}
          className="tab-btn"
          onClick={() => setTab("code")}
        >
          Zona limpia TS
        </button>
      </div>

      {tab === "demorgan" && (
        <>
          <section className="card">
            <h2 className="card-title">Tabla de verdad: negar un AND</h2>
            <p className="card-desc">
              Imagina que entrar a una pantalla exige <strong>A</strong> (sesión válida) y{" "}
              <strong>B</strong> (correo verificado). Haz clic en cada celda para elegir{" "}
              <code>V</code> o <code>F</code> antes de comprobar. No revelamos la respuesta hasta
              que completes tu intento.
            </p>

            <div className="table-wrap" style={{ marginTop: 16 }}>
              <table className="draft-table">
                <thead>
                  <tr>
                    <th>Fila</th>
                    <th>A</th>
                    <th>B</th>
                    <th>!(A && B)</th>
                    <th>!A || !B</th>
                    {showCommonTrap && <th>Error común: !A && !B</th>}
                  </tr>
                </thead>
                <tbody>
                  {TWO_VAR_ROWS.map((row, i) => {
                    const expected = !(row.a && row.b);
                    const trap = !row.a && !row.b;
                    const trapMismatch = showCommonTrap && trap !== expected;
                    return (
                      <tr key={row.idx} className={trapMismatch ? "row-mismatch" : undefined}>
                        <td className="mono">{row.idx}</td>
                        <td>
                          <span className={`bool-chip ${row.a ? "is-true" : "is-false"}`}>
                            {fmtBool(row.a)}
                          </span>
                        </td>
                        <td>
                          <span className={`bool-chip ${row.b ? "is-true" : "is-false"}`}>
                            {fmtBool(row.b)}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className={guessClass(dmLeft[i] ?? null, dmChecked, expected)}
                            onClick={() => {
                              setDmChecked(false);
                              setDmLeft((prev) =>
                                prev.map((v, idx) => (idx === i ? cycleGuess(v) : v)),
                              );
                            }}
                            aria-label={`Fila ${row.idx} !(A && B), valor actual ${guessText(dmLeft[i] ?? null)}`}
                          >
                            {guessText(dmLeft[i] ?? null)}
                          </button>
                        </td>
                        <td>
                          <button
                            type="button"
                            className={guessClass(dmRight[i] ?? null, dmChecked, expected)}
                            onClick={() => {
                              setDmChecked(false);
                              setDmRight((prev) =>
                                prev.map((v, idx) => (idx === i ? cycleGuess(v) : v)),
                              );
                            }}
                            aria-label={`Fila ${row.idx} !A || !B, valor actual ${guessText(dmRight[i] ?? null)}`}
                          >
                            {guessText(dmRight[i] ?? null)}
                          </button>
                        </td>
                        {showCommonTrap && (
                          <td>
                            <span className={`bool-chip ${trap ? "is-true" : "is-false"}`}>
                              {fmtBool(trap)}
                            </span>
                            {trapMismatch && (
                              <span
                                className="mono"
                                style={{ marginLeft: 8, fontSize: 12, color: "var(--negative)" }}
                              >
                                contraejemplo
                              </span>
                            )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="btn-row" style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!dmAllFilled}
                onClick={() => setDmChecked(true)}
              >
                <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Comprobar intento</span>
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setShowCommonTrap((prev) => !prev)}
              >
                {showCommonTrap ? "Ocultar error común" : "Comparar con !A && !B"}
              </button>
              <button type="button" className="btn" onClick={resetDeMorgan}>
                <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Reiniciar</span>
              </button>
            </div>

            {dmChecked && (
              <div
                className={`feedback-note ${dmScore === 8 ? "positive" : "negative"}`}
                style={{ marginTop: 16 }}
              >
                {dmScore === 8
                  ? "Correcto: las 8 celdas coinciden. Ambas columnas son iguales en todas las filas, por eso !(A && B) y !A || !B son equivalentes."
                  : `Acertaste ${dmScore}/8 celdas. Revisa las filas marcadas: pregúntate si basta con que falle un solo interruptor para impedir A && B.`}
              </div>
            )}
          </section>

          <section className="card">
            <h2 className="card-title">Laboratorio de 3 variables: el reto de acceso</h2>
            <p className="card-desc">
              Cambia los interruptores y observa cómo la regla original{" "}
              <code>!(estaAutenticado && (esAdmin || tienePermiso))</code> coincide siempre con
              su forma expandida paso a paso: <code>!estaAutenticado || (!esAdmin && !tienePermiso)</code>.
            </p>
            <div className="btn-row" style={{ marginTop: 16 }}>
              <button
                type="button"
                className={`cell-toggle ${auth ? "selected-true" : ""}`}
                onClick={() => setAuth((v) => !v)}
              >
                estaAutenticado: {fmtBool(auth)}
              </button>
              <button
                type="button"
                className={`cell-toggle ${isAdmin ? "selected-true" : ""}`}
                onClick={() => setIsAdmin((v) => !v)}
              >
                esAdmin: {fmtBool(isAdmin)}
              </button>
              <button
                type="button"
                className={`cell-toggle ${hasPerm ? "selected-true" : ""}`}
                onClick={() => setHasPerm((v) => !v)}
              >
                tienePermiso: {fmtBool(hasPerm)}
              </button>
            </div>
            <div className="quant-readout" style={{ marginTop: 16 }}>
              <div className="quant-box">
                <span className="quant-code">!(estaAutenticado && (esAdmin || tienePermiso))</span>
                <span className={`quant-value ${orig3 ? "is-true" : "is-false"}`}>
                  {fmtBool(orig3)} ({orig3 ? "acceso denegado" : "acceso permitido"})
                </span>
              </div>
              <div className="quant-box">
                <span className="quant-code">!estaAutenticado || (!esAdmin && !tienePermiso)</span>
                <span className={`quant-value ${deMorgan3 ? "is-true" : "is-false"}`}>
                  {fmtBool(deMorgan3)} ({deMorgan3 ? "acceso denegado" : "acceso permitido"})
                </span>
              </div>
            </div>
          </section>
        </>
      )}

      {tab === "implication" && (
        <section className="card">
          <h2 className="card-title">Implicación como promesa: contrapositivo vs. recíproco</h2>
          <p className="card-desc">
            Piensa en <strong>A → B</strong> como una promesa: «si llueve (A), el suelo está
            mojado (B)». La promesa solo se rompe cuando llueve (V) y el suelo está seco (F).
            Completa las 3 columnas y comprueba cuál equivale siempre a A → B.
          </p>

          <div className="table-wrap" style={{ marginTop: 16 }}>
            <table className="draft-table">
              <thead>
                <tr>
                  <th>Fila</th>
                  <th>A (llueve)</th>
                  <th>B (suelo mojado)</th>
                  <th>A → B</th>
                  <th>Contrapositivo (!B → !A)</th>
                  <th>Recíproco (B → A)</th>
                </tr>
              </thead>
              <tbody>
                {TWO_VAR_ROWS.map((row, i) => {
                  const eImp = !row.a || row.b;
                  const eContra = row.b || !row.a;
                  const eConv = !row.b || row.a;
                  const isTrapRow = impChecked && eConv !== eImp;
                  return (
                    <tr key={row.idx} className={isTrapRow ? "row-mismatch" : undefined}>
                      <td className="mono">{row.idx}</td>
                      <td>
                        <span className={`bool-chip ${row.a ? "is-true" : "is-false"}`}>
                          {fmtBool(row.a)}
                        </span>
                      </td>
                      <td>
                        <span className={`bool-chip ${row.b ? "is-true" : "is-false"}`}>
                          {fmtBool(row.b)}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={guessClass(impRows[i] ?? null, impChecked, eImp)}
                          onClick={() => {
                            setImpChecked(false);
                            setImpRows((p) => p.map((v, idx) => (idx === i ? cycleGuess(v) : v)));
                          }}
                        >
                          {guessText(impRows[i] ?? null)}
                        </button>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={guessClass(contraRows[i] ?? null, impChecked, eContra)}
                          onClick={() => {
                            setImpChecked(false);
                            setContraRows((p) =>
                              p.map((v, idx) => (idx === i ? cycleGuess(v) : v)),
                            );
                          }}
                        >
                          {guessText(contraRows[i] ?? null)}
                        </button>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={guessClass(convRows[i] ?? null, impChecked, eConv)}
                          onClick={() => {
                            setImpChecked(false);
                            setConvRows((p) =>
                              p.map((v, idx) => (idx === i ? cycleGuess(v) : v)),
                            );
                          }}
                        >
                          {guessText(convRows[i] ?? null)}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="btn-row" style={{ marginTop: 16 }}>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!impAllFilled}
              onClick={() => setImpChecked(true)}
            >
              <Check size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Comprobar tabla</span>
            </button>
            <button type="button" className="btn" onClick={resetImplication}>
              <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Reiniciar</span>
            </button>
          </div>

          {impChecked && (
            <div
              className={`feedback-note ${impScore === 12 ? "positive" : "negative"}`}
              style={{ marginTop: 16 }}
            >
              {impScore === 12
                ? "Exacto (12/12). El contrapositivo coincide con A → B en las 4 filas; el recíproco falla en la fila 10 (suelo mojado sin lluvia)."
                : `Acertaste ${impScore}/12. Recuerda: una implicación X → Y solo es F cuando X es V y Y es F.`}
            </div>
          )}
        </section>
      )}

      {tab === "quantifiers" && (
        <section className="card">
          <h2 className="card-title">Cuantificadores en vivo: .every() (∀) y .some() (∃)</h2>
          <p className="card-desc">
            Frase objetivo: <strong>«Para todo usuario u, existe al menos una sesión activa.»</strong>{" "}
            Apaga la sesión de un usuario para comprobar cómo basta un solo contraejemplo para
            romper un «para todo».
          </p>

          <div className="user-grid" style={{ marginTop: 16 }}>
            {users.map((u) => (
              <div key={u.id} className="user-card">
                <div>
                  <div className="user-name">{u.name}</div>
                  <div className="user-sessions">{u.sessions} sesiones activas</div>
                </div>
                <button
                  type="button"
                  className={`cell-toggle ${u.sessions > 0 ? "selected-true" : ""}`}
                  onClick={() => toggleUserSessions(u.id)}
                >
                  {u.sessions > 0 ? "Dejar en 0" : "Activar 1"}
                </button>
              </div>
            ))}
          </div>

          <div className="quant-readout" style={{ marginTop: 16 }}>
            <div className="quant-box">
              <span className="quant-code">users.every(u =&gt; u.sessions &gt;= 1)</span>
              <span className={`quant-value ${everyActive ? "is-true" : "is-false"}`}>
                {fmtBool(everyActive)}
              </span>
            </div>
            <div className="quant-box">
              <span className="quant-code">users.some(u =&gt; u.sessions === 0)</span>
              <span className={`quant-value ${someInactive ? "is-true" : "is-false"}`}>
                {fmtBool(someInactive)}
              </span>
            </div>
          </div>

          <div style={{ marginTop: 20 }}>
            <p className="card-desc">
              <strong>Comprobación rápida:</strong> ¿qué frase describe con exactitud la negación
              de «Para todo usuario existe al menos una sesión activa»?
            </p>
            <div className="btn-row" style={{ marginTop: 12 }}>
              <button
                type="button"
                className="btn"
                onClick={() => setQuantAnswer("all-none")}
              >
                Ningún usuario tiene sesión activa
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => setQuantAnswer("exists-none")}
              >
                Existe al menos un usuario sin ninguna sesión activa
              </button>
            </div>
            {quantAnswer && (
              <div
                className={`feedback-note ${quantAnswer === "exists-none" ? "positive" : "negative"}`}
                style={{ marginTop: 12 }}
              >
                {quantAnswer === "exists-none"
                  ? "Exacto: negar ∀u ∃s activa se convierte en ∃u ∀s inactiva. En JS: users.some(u => u.sessions === 0)."
                  : "No hace falta que fallen todos. Apaga un solo usuario arriba y mira cómo .every() ya cae a F."}
              </div>
            )}
          </div>
        </section>
      )}

      {tab === "code" && (
        <section className="card">
          <h2 className="card-title">Siguiente paso en zona limpia (TypeScript estricto)</h2>
          <p className="card-desc">
            Cuando te sientas cómodo con las 3 mesas anteriores, apaga el autocompletado de IA e
            implementa las funciones en <code>practice/typescript/P1-E1-M01/logic.ts</code>.
          </p>
          <pre className="code-block" style={{ marginTop: 16 }}>
            <code>{LOGIC_STUB}</code>
          </pre>
          <div className="step-list" style={{ marginTop: 16 }}>
            <div className="step-row">npm run typecheck</div>
            <div className="step-row">node --test practice/typescript/P1-E1-M01/logic.test.ts</div>
          </div>
        </section>
      )}
    </div>
  );
}
