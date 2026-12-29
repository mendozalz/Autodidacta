import { useRef, useState, type KeyboardEvent } from "react";
import { RotateCcw, Check } from "lucide-react";
import { LessonBrief } from "./LessonBrief";
import {
  LOGIC_NOTATIONS,
  LOGIC_REFERENCES,
  NOTATION_ORDER,
  evalAccessExpanded,
  evalAccessOriginal,
  evalAllActive,
  evalAnyInactive,
  evalContrapositive,
  evalConverse,
  evalDeMorganAnd,
  evalDeMorganDisjunction,
  evalDeMorganTrap,
  evalImplies,
  formatBool,
  type LogicNotation,
  type LogicTab,
  type NotationId,
} from "../data/logicNotations.ts";

type GuessValue = boolean | null;

interface LogicWorkbenchProps {
  activeTab: LogicTab;
  onSelectTab: (tab: LogicTab) => void;
  notationId: NotationId;
  onSelectNotation: (notation: NotationId) => void;
}

const TAB_ITEMS: readonly { readonly id: LogicTab; readonly label: string }[] = [
  { id: "demorgan", label: "De Morgan" },
  { id: "implication", label: "Implicación" },
  { id: "quantifiers", label: "Cuantificadores" },
  { id: "code", label: "Contrato y práctica" },
];

const TWO_VAR_ROWS: readonly { a: boolean; b: boolean; idx: string }[] = [
  { idx: "11", a: true, b: true },
  { idx: "10", a: true, b: false },
  { idx: "01", a: false, b: true },
  { idx: "00", a: false, b: false },
];

const INITIAL_USERS = [
  { id: "ana", name: "Ana", baseSessions: 2, enabled: true },
  { id: "luis", name: "Luis", baseSessions: 1, enabled: true },
  { id: "mara", name: "Mara", baseSessions: 1, enabled: true },
  { id: "diego", name: "Diego", baseSessions: 2, enabled: true },
];

function cycleGuess(current: GuessValue): GuessValue {
  if (current === null) return true;
  if (current === true) return false;
  return null;
}

function guessText(value: GuessValue, notation: LogicNotation): string {
  if (value === null) return "—";
  return formatBool(value, notation);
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

export function LogicWorkbench({
  activeTab,
  onSelectTab,
  notationId,
  onSelectNotation,
}: LogicWorkbenchProps) {
  const notation = LOGIC_NOTATIONS[notationId];
  const tabRefs = useRef<Partial<Record<LogicTab, HTMLButtonElement | null>>>({});

  // De Morgan 2-var state
  const [dmLeft, setDmLeft] = useState<GuessValue[]>([null, null, null, null]);
  const [dmRight, setDmRight] = useState<GuessValue[]>([null, null, null, null]);
  const [dmChecked, setDmChecked] = useState(false);
  const [showCommonTrap, setShowCommonTrap] = useState(false);

  // De Morgan 3-var interactive explorer (expansion gated behind button to avoid spoilers)
  const [auth, setAuth] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasPerm, setHasPerm] = useState(true);
  const [revealExpansion, setRevealExpansion] = useState(false);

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
    const expLeft = evalDeMorganAnd(row.a, row.b);
    const expRight = evalDeMorganDisjunction(row.a, row.b);
    return (
      acc +
      (dmLeft[i] === expLeft ? 1 : 0) +
      (dmRight[i] === expRight ? 1 : 0)
    );
  }, 0);

  const orig3 = evalAccessOriginal(auth, isAdmin, hasPerm);
  const deMorgan3 = evalAccessExpanded(auth, isAdmin, hasPerm);

  const impAllFilled =
    impRows.every((v) => v !== null) &&
    contraRows.every((v) => v !== null) &&
    convRows.every((v) => v !== null);
  const impScore = TWO_VAR_ROWS.reduce((acc, row, i) => {
    const eImp = evalImplies(row.a, row.b);
    const eContra = evalContrapositive(row.a, row.b);
    const eConv = evalConverse(row.a, row.b);
    return (
      acc +
      (impRows[i] === eImp ? 1 : 0) +
      (contraRows[i] === eContra ? 1 : 0) +
      (convRows[i] === eConv ? 1 : 0)
    );
  }, 0);

  const sessionCounts = users.map((u) => (u.enabled ? u.baseSessions : 0));
  const everyActive = evalAllActive(sessionCounts);
  const someInactive = evalAnyInactive(sessionCounts);

  const toggleUserSessions = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, enabled: !u.enabled } : u)),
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

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % TAB_ITEMS.length;
    if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
    if (event.key === "Home") nextIdx = 0;
    if (event.key === "End") nextIdx = TAB_ITEMS.length - 1;
    if (nextIdx === null) return;
    const nextItem = TAB_ITEMS[nextIdx];
    if (!nextItem) return;
    event.preventDefault();
    onSelectTab(nextItem.id);
    tabRefs.current[nextItem.id]?.focus();
  };

  return (
    <div className="content">
      <header className="page-header">
        <div className="page-meta-row">
          <span>P1-E1-M01</span>
          <span>Etapa E1</span>
          <span>Agnóstico al lenguaje</span>
        </div>
        <h1 className="page-title">Proposiciones, cuantificadores y pruebas</h1>
        <p className="page-subtitle">
          La lógica es independiente del lenguaje: empieza en notación formal y alterna en vivo
          con TypeScript, Python o Blood (pre-alpha) para comprobar cómo se escribe la misma
          regla en cada sintaxis.
        </p>
      </header>

      <LessonBrief moduleId="P1-E1-M01" />

      <section
        className="notation-bar"
        data-tour="notation-switcher"
        aria-label="Selector de notación"
      >
        <div
          className="notation-pills"
          role="group"
          aria-label="Notación de lógica"
        >
          {NOTATION_ORDER.map((id) => {
            const item = LOGIC_NOTATIONS[id];
            return (
              <button
                key={id}
                type="button"
                className="notation-pill"
                aria-pressed={notationId === id}
                onClick={() => onSelectNotation(id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="notation-note">{notation.statusNote}</p>
      </section>

      <section className="framing-grid" aria-label="Encuadre pedagógico Einstickman">
        <article className="framing-item">
          <span className="framing-label">01 Motivación</span>
          <p className="framing-text">
            Muchos errores en aplicaciones y APIs nacen de negar mal una condición, invertir un
            cuantificador como <code>{notation.framingMotivationCode}</code> o confundir una
            condición necesaria con una suficiente.
          </p>
        </article>
        <article className="framing-item">
          <span className="framing-label">02 Intuición</span>
          <p className="framing-text">
            En De Morgan piensa en dos interruptores: negar una serie (
            <code>{notation.framingIntuitionAnd}</code>) pide que falle al menos uno (
            <code>{notation.framingIntuitionOr}</code>). La implicación funciona como una promesa.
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
        {TAB_ITEMS.map((item, idx) => {
          const selected = activeTab === item.id;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              id={`logic-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`logic-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className="tab-btn"
              onClick={() => onSelectTab(item.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {activeTab === "demorgan" && (
        <div
          id="logic-panel-demorgan"
          role="tabpanel"
          aria-labelledby="logic-tab-demorgan"
          className="panel-stack"
        >
          <section className="card" data-tour="demorgan-table">
            <h2 className="card-title">Tabla de verdad: negar un AND</h2>
            <p className="card-desc">
              Imagina que entrar a una pantalla exige <strong>A</strong> (sesión válida) y{" "}
              <strong>B</strong> (correo verificado). Haz clic en cada celda para elegir{" "}
              <code>{notation.boolTrue}</code> o <code>{notation.boolFalse}</code> antes de
              comprobar. No revelamos la respuesta hasta que completes tu intento.
            </p>

            <div className="table-wrap spaced-top-4">
              <table className="draft-table">
                <thead>
                  <tr>
                    <th>Fila</th>
                    <th>A</th>
                    <th>B</th>
                    <th>{notation.deMorganLeft}</th>
                    <th>{notation.deMorganRight}</th>
                    {showCommonTrap && <th>Error común: {notation.deMorganTrap}</th>}
                  </tr>
                </thead>
                <tbody>
                  {TWO_VAR_ROWS.map((row, i) => {
                    const expLeft = evalDeMorganAnd(row.a, row.b);
                    const expRight = evalDeMorganDisjunction(row.a, row.b);
                    const trap = evalDeMorganTrap(row.a, row.b);
                    const trapMismatch = showCommonTrap && trap !== expLeft;
                    return (
                      <tr key={row.idx} className={trapMismatch ? "row-mismatch" : undefined}>
                        <td className="mono">{row.idx}</td>
                        <td>
                          <span className={`bool-chip ${row.a ? "is-true" : "is-false"}`}>
                            {formatBool(row.a, notation)}
                          </span>
                        </td>
                        <td>
                          <span className={`bool-chip ${row.b ? "is-true" : "is-false"}`}>
                            {formatBool(row.b, notation)}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className={guessClass(dmLeft[i] ?? null, dmChecked, expLeft)}
                            onClick={() => {
                              setDmChecked(false);
                              setDmLeft((prev) =>
                                prev.map((v, idx) => (idx === i ? cycleGuess(v) : v)),
                              );
                            }}
                            aria-label={`Fila ${row.idx} ${notation.deMorganLeft}, valor actual ${guessText(dmLeft[i] ?? null, notation)}`}
                          >
                            {guessText(dmLeft[i] ?? null, notation)}
                          </button>
                        </td>
                        <td>
                          <button
                            type="button"
                            className={guessClass(dmRight[i] ?? null, dmChecked, expRight)}
                            onClick={() => {
                              setDmChecked(false);
                              setDmRight((prev) =>
                                prev.map((v, idx) => (idx === i ? cycleGuess(v) : v)),
                              );
                            }}
                            aria-label={`Fila ${row.idx} ${notation.deMorganRight}, valor actual ${guessText(dmRight[i] ?? null, notation)}`}
                          >
                            {guessText(dmRight[i] ?? null, notation)}
                          </button>
                        </td>
                        {showCommonTrap && (
                          <td>
                            <span className={`bool-chip ${trap ? "is-true" : "is-false"}`}>
                              {formatBool(trap, notation)}
                            </span>
                            {trapMismatch && (
                              <span className="inline-tag negative">contraejemplo</span>
                            )}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="btn-row spaced-top-4">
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
                aria-pressed={showCommonTrap}
                onClick={() => setShowCommonTrap((prev) => !prev)}
              >
                {showCommonTrap
                  ? "Ocultar error común"
                  : `Comparar con ${notation.deMorganTrap}`}
              </button>
              <button type="button" className="btn" onClick={resetDeMorgan}>
                <RotateCcw size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Reiniciar</span>
              </button>
            </div>

            {dmChecked && (
              <div
                role="status"
                aria-live="polite"
                className={`feedback-note spaced-top-4 ${dmScore === 8 ? "positive" : "negative"}`}
              >
                {dmScore === 8
                  ? `Correcto: las 8 celdas coinciden. Ambas columnas son iguales en todas las filas, por eso ${notation.deMorganLeft} y ${notation.deMorganRight} son equivalentes.`
                  : `Acertaste ${dmScore}/8 celdas. Revisa las filas marcadas: pregúntate si basta con que falle un solo interruptor para impedir la conjunción.`}
              </div>
            )}
          </section>

          <section className="card">
            <h2 className="card-title">Laboratorio de 3 variables: el reto de acceso</h2>
            <p className="card-desc">
              Cambia los interruptores para explorar la regla original{" "}
              <code>{notation.accessOriginal}</code>. Deriva primero la expansión en papel y
              pulsa el botón solo cuando quieras contrastar tu resultado.
            </p>
            <div className="btn-row spaced-top-4">
              <button
                type="button"
                aria-pressed={auth}
                className={`cell-toggle ${auth ? "selected-true" : ""}`}
                onClick={() => setAuth((v) => !v)}
              >
                {notation.accessVarLabels.auth}: {formatBool(auth, notation)}
              </button>
              <button
                type="button"
                aria-pressed={isAdmin}
                className={`cell-toggle ${isAdmin ? "selected-true" : ""}`}
                onClick={() => setIsAdmin((v) => !v)}
              >
                {notation.accessVarLabels.isAdmin}: {formatBool(isAdmin, notation)}
              </button>
              <button
                type="button"
                aria-pressed={hasPerm}
                className={`cell-toggle ${hasPerm ? "selected-true" : ""}`}
                onClick={() => setHasPerm((v) => !v)}
              >
                {notation.accessVarLabels.hasPerm}: {formatBool(hasPerm, notation)}
              </button>
              <button
                type="button"
                className="btn"
                aria-pressed={revealExpansion}
                onClick={() => setRevealExpansion((v) => !v)}
              >
                {revealExpansion
                  ? "Ocultar expansión De Morgan"
                  : "Revelar expansión De Morgan"}
              </button>
            </div>
            <div className="quant-readout spaced-top-4">
              <div className="quant-box">
                <span className="quant-code">{notation.accessOriginal}</span>
                <span className={`quant-value ${orig3 ? "is-true" : "is-false"}`}>
                  {formatBool(orig3, notation)} ({orig3 ? "acceso denegado" : "acceso permitido"})
                </span>
              </div>
              {revealExpansion ? (
                <div className="quant-box">
                  <span className="quant-code">{notation.accessExpanded}</span>
                  <span className={`quant-value ${deMorgan3 ? "is-true" : "is-false"}`}>
                    {formatBool(deMorgan3, notation)} (
                    {deMorgan3 ? "acceso denegado" : "acceso permitido"})
                  </span>
                </div>
              ) : (
                <div className="quant-box quant-box-muted">
                  <span className="quant-code">Expansión oculta hasta tu intento</span>
                  <span className="card-desc">
                    Aplica De Morgan dos veces en papel para quitar la negación externa.
                  </span>
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {activeTab === "implication" && (
        <div
          id="logic-panel-implication"
          role="tabpanel"
          aria-labelledby="logic-tab-implication"
        >
          <section className="card">
            <h2 className="card-title">Implicación como promesa: contrapositivo vs. recíproco</h2>
            <p className="card-desc">
              En lógica clásica, <strong>A → B</strong> es la <em>implicación material</em>{" "}
              (veritativo-funcional, no causalidad física): solo es {notation.boolFalse} cuando{" "}
              A es {notation.boolTrue} y B es {notation.boolFalse}. Cuando el antecedente A es{" "}
              {notation.boolFalse}, la proposición resulta {notation.boolTrue} por{" "}
              <strong>verdad vacua</strong>. Completa las 3 columnas y comprueba cuál equivale
              siempre a la implicación original.
            </p>

            <div className="table-wrap spaced-top-4">
              <table className="draft-table">
                <thead>
                  <tr>
                    <th>Fila</th>
                    <th>A (llueve)</th>
                    <th>B (suelo mojado)</th>
                    <th>{notation.implication}</th>
                    <th>Contrapositivo ({notation.contrapositive})</th>
                    <th>Recíproco ({notation.converse})</th>
                  </tr>
                </thead>
                <tbody>
                  {TWO_VAR_ROWS.map((row, i) => {
                    const eImp = evalImplies(row.a, row.b);
                    const eContra = evalContrapositive(row.a, row.b);
                    const eConv = evalConverse(row.a, row.b);
                    const isConverseDiff = impChecked && eConv !== eImp;
                    return (
                      <tr key={row.idx} className={isConverseDiff ? "row-compare" : undefined}>
                        <td className="mono">{row.idx}</td>
                        <td>
                          <span className={`bool-chip ${row.a ? "is-true" : "is-false"}`}>
                            {formatBool(row.a, notation)}
                          </span>
                        </td>
                        <td>
                          <span className={`bool-chip ${row.b ? "is-true" : "is-false"}`}>
                            {formatBool(row.b, notation)}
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
                            aria-label={`Fila ${row.idx} ${notation.implication}, valor actual ${guessText(impRows[i] ?? null, notation)}`}
                          >
                            {guessText(impRows[i] ?? null, notation)}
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
                            aria-label={`Fila ${row.idx} contrapositivo ${notation.contrapositive}, valor actual ${guessText(contraRows[i] ?? null, notation)}`}
                          >
                            {guessText(contraRows[i] ?? null, notation)}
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
                            aria-label={`Fila ${row.idx} recíproco ${notation.converse}, valor actual ${guessText(convRows[i] ?? null, notation)}`}
                          >
                            {guessText(convRows[i] ?? null, notation)}
                          </button>
                          {isConverseDiff && (
                            <span className="inline-tag accent">recíproco ≠ implicación</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="btn-row spaced-top-4">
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
                role="status"
                aria-live="polite"
                className={`feedback-note spaced-top-4 ${impScore === 12 ? "positive" : "negative"}`}
              >
                {impScore === 12
                  ? `Exacto (12/12). El contrapositivo (${notation.contrapositive}) coincide con ${notation.implication} en las 4 filas; el recíproco difiere en las filas 10 (llueve y suelo seco) y 01 (suelo mojado sin lluvia).`
                  : `Acertaste ${impScore}/12. Recuerda: una implicación X → Y solo es ${notation.boolFalse} cuando X es ${notation.boolTrue} y Y es ${notation.boolFalse}.`}
              </div>
            )}
          </section>
        </div>
      )}

      {activeTab === "quantifiers" && (
        <div
          id="logic-panel-quantifiers"
          role="tabpanel"
          aria-labelledby="logic-tab-quantifiers"
        >
          <section className="card">
            <h2 className="card-title">Cuantificadores en vivo: ∀ (para todo) y ∃ (existe)</h2>
            <p className="card-desc">
              Frase objetivo: <strong>«Para todo usuario u, existe al menos una sesión activa.»</strong>{" "}
              Apaga la sesión de un usuario para comprobar cómo basta un solo contraejemplo para
              romper un «para todo». Dominio: conteo entero no negativo{" "}
              <code>ℕ = {"{0, 1, 2, ...}"}</code> (fuera de ℕ, la negación exacta de{" "}
              <code>s ≥ 1</code> es <code>¬(s ≥ 1)</code>, no <code>s = 0</code>). Antes de
              abrir la suite de código, predice qué deberían devolver ambos cuantificadores sobre
              una lista vacía <code>U = ∅</code>.
            </p>

            <div className="user-grid spaced-top-4">
              {users.map((u) => {
                const count = u.enabled ? u.baseSessions : 0;
                return (
                  <div key={u.id} className="user-card">
                    <div>
                      <div className="user-name">{u.name}</div>
                      <div className="user-sessions">{count} sesiones activas</div>
                    </div>
                    <button
                      type="button"
                      aria-pressed={u.enabled}
                      className={`cell-toggle ${u.enabled ? "selected-true" : ""}`}
                      onClick={() => toggleUserSessions(u.id)}
                    >
                      {u.enabled ? "Dejar en 0" : `Restaurar ${u.baseSessions}`}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="quant-readout spaced-top-4">
              <div className="quant-box">
                <span className="quant-code">{notation.quantAll}</span>
                <span className={`quant-value ${everyActive ? "is-true" : "is-false"}`}>
                  {formatBool(everyActive, notation)}
                </span>
              </div>
              <div className="quant-box">
                <span className="quant-code">{notation.quantSome}</span>
                <span className={`quant-value ${someInactive ? "is-true" : "is-false"}`}>
                  {formatBool(someInactive, notation)}
                </span>
              </div>
            </div>

            <div className="spaced-top-5">
              <p className="card-desc">
                <strong>Comprobación rápida:</strong> ¿qué frase describe con exactitud la negación
                de «Para todo usuario existe al menos una sesión activa»?
              </p>
              <div className="btn-row spaced-top-3">
                <button
                  type="button"
                  aria-pressed={quantAnswer === "all-none"}
                  className={`btn ${quantAnswer === "all-none" ? "btn-selected" : ""}`}
                  onClick={() => setQuantAnswer("all-none")}
                >
                  Ningún usuario tiene sesión activa
                </button>
                <button
                  type="button"
                  aria-pressed={quantAnswer === "exists-none"}
                  className={`btn ${quantAnswer === "exists-none" ? "btn-selected" : ""}`}
                  onClick={() => setQuantAnswer("exists-none")}
                >
                  Existe al menos un usuario sin ninguna sesión activa
                </button>
              </div>
              {quantAnswer && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`feedback-note spaced-top-3 ${quantAnswer === "exists-none" ? "positive" : "negative"}`}
                >
                  {quantAnswer === "exists-none"
                    ? `Exacto: ${notation.quantNegationNote}.`
                    : `No hace falta que fallen todos. Apaga un solo usuario arriba y mira cómo ${notation.quantAll} ya cae a ${notation.boolFalse}.`}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {activeTab === "code" && (
        <div
          id="logic-panel-code"
          role="tabpanel"
          aria-labelledby="logic-tab-code"
        >
          <section className="card">
            <h2 className="card-title">{notation.codeTitle}</h2>
            <p className="card-desc">{notation.codeDesc}</p>
            <pre className="code-block spaced-top-4">
              <code>{notation.codeStub}</code>
            </pre>
            {notation.codeStatusNote && (
              <p className="notation-note spaced-top-3">{notation.codeStatusNote}</p>
            )}
            <div className="step-list spaced-top-4">
              {notation.codeCommands.map((cmd) => (
                <div key={cmd} className="step-row">
                  {cmd}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      <details className="refs-disclosure">
        <summary className="refs-summary">
          Fuentes académicas y especificaciones primarias ({LOGIC_REFERENCES.length})
        </summary>
        <ul className="refs-list">
          {LOGIC_REFERENCES.map((ref) => (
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
