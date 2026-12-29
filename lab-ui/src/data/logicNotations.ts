export type NotationId = "formal" | "typescript" | "python" | "blood";
export type LogicTab = "demorgan" | "implication" | "quantifiers" | "code";

export interface AcademicReference {
  readonly id: string;
  readonly title: string;
  readonly source: string;
  readonly url: string;
  readonly scope: string;
}

export const LOGIC_REFERENCES: readonly AcademicReference[] = [
  {
    id: "sep-classical-logic",
    title: "Classical Logic",
    source: "Stanford Encyclopedia of Philosophy",
    url: "https://plato.stanford.edu/entries/logic-classical/",
    scope: "Sintaxis y semántica veritativo-funcional, Leyes de De Morgan y cuantificadores.",
  },
  {
    id: "sep-conditionals",
    title: "Indicative Conditionals",
    source: "Stanford Encyclopedia of Philosophy",
    url: "https://plato.stanford.edu/entries/conditionals/",
    scope: "Distinción entre condicional material (¬A ∨ B) y causalidad en lenguaje natural.",
  },
  {
    id: "mit-6042j",
    title: "Mathematics for Computer Science (6.042J)",
    source: "MIT OpenCourseWare (Lehman, Leighton y Meyer)",
    url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    scope: "Contrapositivo, recíproco, contraejemplos y verdad vacua sobre conjuntos vacíos.",
  },
  {
    id: "python-pep-285",
    title: "PEP 285: Adding a bool type",
    source: "Python Enhancement Proposals (python.org)",
    url: "https://peps.python.org/pep-0285/",
    scope: "bool hereda de int en Python; comprobar bool antes que int o float.",
  },
  {
    id: "python-pep-484",
    title: "PEP 484: Type Hints (Numeric Tower)",
    source: "Python Enhancement Proposals (python.org)",
    url: "https://peps.python.org/pep-0484/",
    scope: "Subtipado estático int -> float -> complex (atajo del checker, no herencia en tiempo de ejecución).",
  },
  {
    id: "python-pep-585",
    title: "PEP 585: Type Hinting Generics In Standard Collections",
    source: "Python Enhancement Proposals (python.org)",
    url: "https://peps.python.org/pep-0585/",
    scope: "Permite suscribir colecciones estándar como collections.abc.Sequence[T] desde Python 3.9.",
  },
  {
    id: "blood-language-guide",
    title: "Blood Language Guide (early pre-alpha)",
    source: "anomalyco/blood (docs/guide/language.md, rama dev)",
    url: "https://github.com/anomalyco/blood/blob/dev/docs/guide/language.md",
    scope: "Sintaxis verificada: pub struct, str, u64 (subconjunto finito 0..2⁶⁴-1 de ℕ), bool y declaraciones service sin cuerpo.",
  },
];

export const MATRIX_REFERENCES: readonly AcademicReference[] = [
  {
    id: "mit-1806",
    title: "Linear Algebra (18.06)",
    source: "MIT OpenCourseWare (Gilbert Strang)",
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    scope: "Producto punto geométrico, combinación lineal de columnas y transformación afín Wx + b.",
  },
  {
    id: "w3c-aria-apg",
    title: "ARIA Authoring Practices Guide (APG)",
    source: "W3C Web Accessibility Initiative",
    url: "https://www.w3.org/WAI/ARIA/apg/",
    scope: "Patrón de pestañas con teclado, regiones de estado y gestión de foco accesible.",
  },
];

export interface LogicNotation {
  readonly id: NotationId;
  readonly label: string;
  readonly shortLabel: string;
  readonly isPreAlpha: boolean;
  readonly statusNote: string;
  readonly boolTrue: string;
  readonly boolFalse: string;
  readonly framingMotivationCode: string;
  readonly framingIntuitionAnd: string;
  readonly framingIntuitionOr: string;
  readonly deMorganLeft: string;
  readonly deMorganRight: string;
  readonly deMorganTrap: string;
  readonly accessOriginal: string;
  readonly accessExpanded: string;
  readonly accessVarLabels: {
    readonly auth: string;
    readonly isAdmin: string;
    readonly hasPerm: string;
  };
  readonly implication: string;
  readonly contrapositive: string;
  readonly converse: string;
  readonly quantAll: string;
  readonly quantSome: string;
  readonly quantNegationNote: string;
  readonly codeTitle: string;
  readonly codeDesc: string;
  readonly codeStub: string;
  readonly codeCommands: readonly string[];
  readonly codeStatusNote?: string;
}

export const NOTATION_ORDER: readonly NotationId[] = [
  "formal",
  "typescript",
  "python",
  "blood",
];

export const LOGIC_NOTATIONS: Readonly<Record<NotationId, LogicNotation>> = {
  formal: {
    id: "formal",
    label: "Lógica formal",
    shortLabel: "Formal",
    isPreAlpha: false,
    statusNote:
      "Notación universal independiente del lenguaje: V = Verdadero, F = Falso.",
    boolTrue: "V",
    boolFalse: "F",
    framingMotivationCode: "∀u",
    framingIntuitionAnd: "∧",
    framingIntuitionOr: "∨",
    deMorganLeft: "¬(A ∧ B)",
    deMorganRight: "¬A ∨ ¬B",
    deMorganTrap: "¬A ∧ ¬B",
    accessOriginal: "¬(auth ∧ (admin ∨ permiso))",
    accessExpanded: "¬auth ∨ (¬admin ∧ ¬permiso)",
    accessVarLabels: {
      auth: "auth",
      isAdmin: "admin",
      hasPerm: "permiso",
    },
    implication: "A → B",
    contrapositive: "¬B → ¬A",
    converse: "B → A",
    quantAll: "∀u ∈ U, activeSessions(u) ≥ 1",
    quantSome: "∃u ∈ U, ¬(activeSessions(u) ≥ 1)",
    quantNegationNote:
      "¬(∀u P(u)) ≡ ∃u ¬P(u). Solo bajo el dominio s ∈ ℕ = {0, 1, 2, ...}, ¬(s ≥ 1) equivale a s = 0",
    codeTitle: "Especificación formal y verificación local",
    codeDesc:
      "Primero fija el contrato lógico sin depender de sintaxis. Después tradúcelo a mano en TypeScript estricto (practice/typescript/P1-E1-M01/logic.ts) o Python 3.12 (practice/python_ds/P1-E1-M01/logic.py).",
    codeStub: `Contrato de acceso (3 variables booleanas)
  canAccessNegated(auth, admin, permiso) : bool
    equivalente sin negación externa a ¬(auth ∧ (admin ∨ permiso))

Contrato de implicación material
  implies(A, B) : bool          ≡ A → B  (veritativo-funcional)
  contrapositive(A, B) : bool   ≡ ¬B → ¬A

Contrato de cuantificadores sobre lista finita U
  everyUserHasActiveSession(U) : bool        ≡ ∀u ∈ U, activeSessions(u) ≥ 1
  negatedEveryUserHasActiveSession(U) : bool ≡ ∃u ∈ U, ¬(activeSessions(u) ≥ 1)
  (si s ∈ ℕ, ¬(s ≥ 1) equivale a s = 0; para U = ∅, ∀ es V y ∃ es F)

Contrato de discriminación por tipo
  describeValue(v : string | number | bool) : string`,
    codeCommands: [
      "npm run typecheck",
      "node --test practice/typescript/P1-E1-M01/logic.test.ts",
      "python3 -m unittest -v practice/python_ds/P1-E1-M01/test_logic.py",
    ],
  },
  typescript: {
    id: "typescript",
    label: "TypeScript",
    shortLabel: "TS",
    isPreAlpha: false,
    statusNote:
      "Track principal ejecutable del repositorio (Node 24, strict: true). Booleanos: true y false.",
    boolTrue: "true",
    boolFalse: "false",
    framingMotivationCode: ".every()",
    framingIntuitionAnd: "&&",
    framingIntuitionOr: "||",
    deMorganLeft: "!(A && B)",
    deMorganRight: "!A || !B",
    deMorganTrap: "!A && !B",
    accessOriginal: "!(estaAutenticado && (esAdmin || tienePermiso))",
    accessExpanded: "!estaAutenticado || (!esAdmin && !tienePermiso)",
    accessVarLabels: {
      auth: "estaAutenticado",
      isAdmin: "esAdmin",
      hasPerm: "tienePermiso",
    },
    implication: "implies(A, B)",
    contrapositive: "implies(!B, !A)",
    converse: "implies(B, A)",
    quantAll: "∀u: u.activeSessions >= 1",
    quantSome: "∃u: !(u.activeSessions >= 1)",
    quantNegationNote:
      "¬(∀u P(u)) ≡ ∃u ¬P(u). Con activeSessions ∈ ℕ, !(s >= 1) equivale a s === 0",
    codeTitle: "Siguiente paso en zona limpia (TypeScript estricto)",
    codeDesc:
      "Apaga el autocompletado de IA e implementa únicamente los contratos pendientes en practice/typescript/P1-E1-M01/logic.ts.",
    codeStub: `export interface AccessInput {
  readonly estaAutenticado: boolean;
  readonly esAdmin: boolean;
  readonly tienePermiso: boolean;
}

export interface UserSession {
  readonly name: string;
  readonly activeSessions: number;
}

export declare function canAccessNegated(input: AccessInput): boolean;
export declare function implies(a: boolean, b: boolean): boolean;
export declare function contrapositive(a: boolean, b: boolean): boolean;
export declare function everyUserHasActiveSession(users: readonly UserSession[]): boolean;
export declare function negatedEveryUserHasActiveSession(users: readonly UserSession[]): boolean;
export declare function describeValue(value: string | number | boolean): string;`,
    codeCommands: [
      "npm run typecheck",
      "node --test practice/typescript/P1-E1-M01/logic.test.ts",
    ],
  },
  python: {
    id: "python",
    label: "Python",
    shortLabel: "Python",
    isPreAlpha: false,
    statusNote:
      "Track especializado del repositorio (Python 3.12). Booleanos: True y False.",
    boolTrue: "True",
    boolFalse: "False",
    framingMotivationCode: "all()",
    framingIntuitionAnd: "and",
    framingIntuitionOr: "or",
    deMorganLeft: "not (A and B)",
    deMorganRight: "(not A) or (not B)",
    deMorganTrap: "(not A) and (not B)",
    accessOriginal: "not (esta_autenticado and (es_admin or tiene_permiso))",
    accessExpanded: "(not esta_autenticado) or ((not es_admin) and (not tiene_permiso))",
    accessVarLabels: {
      auth: "esta_autenticado",
      isAdmin: "es_admin",
      hasPerm: "tiene_permiso",
    },
    implication: "implies(A, B)",
    contrapositive: "implies(not B, not A)",
    converse: "implies(B, A)",
    quantAll: "∀u: u.active_sessions >= 1",
    quantSome: "∃u: not (u.active_sessions >= 1)",
    quantNegationNote:
      "¬(∀u P(u)) ≡ ∃u ¬P(u). Con active_sessions ∈ ℕ, not (s >= 1) equivale a s == 0",
    codeTitle: "Contratos ejecutables en Python 3.12",
    codeDesc:
      "P1-E1-M01 tiene suite ejecutable en Python 3.12 (practice/python_ds/P1-E1-M01/logic.py). Estas firmas evitan sombrear input() y usan collections.abc.Sequence[T] (PEP 585) para colecciones de solo lectura.",
    codeStub: `from collections.abc import Sequence
from dataclasses import dataclass

@dataclass(frozen=True)
class AccessInput:
    esta_autenticado: bool
    es_admin: bool
    tiene_permiso: bool

@dataclass(frozen=True)
class UserSession:
    name: str
    active_sessions: int

def can_access_negated(inp: AccessInput) -> bool: ...
def implies(a: bool, b: bool) -> bool: ...
def contrapositive(a: bool, b: bool) -> bool: ...
def every_user_has_active_session(users: Sequence[UserSession]) -> bool: ...
def negated_every_user_has_active_session(users: Sequence[UserSession]) -> bool: ...
# PEP 285: bool es subclase de int; verifica bool antes que int/float
def describe_value(value: str | int | float | bool) -> str: ...`,
    codeCommands: [
      "python3 -m unittest -v practice/python_ds/P1-E1-M01/test_logic.py",
      "node --test practice/typescript/P1-E1-M01/logic.test.ts",
    ],
    codeStatusNote:
      "P1-E1-M01 es ejecutable en TypeScript y Python 3.12; `npm run test:py` ejecuta todos los módulos Python del repositorio.",
  },
  blood: {
    id: "blood",
    label: "Blood (pre-alpha)",
    shortLabel: "Blood",
    isPreAlpha: true,
    statusNote:
      "Lente sintáctica de referencia (early pre-alpha en anomalyco/blood, sin compatibilidad garantizada antes de 1.0). No hay toolchain instalado en el repo.",
    boolTrue: "true",
    boolFalse: "false",
    framingMotivationCode: "∀u",
    framingIntuitionAnd: "&&",
    framingIntuitionOr: "||",
    deMorganLeft: "!(A && B)",
    deMorganRight: "!A || !B",
    deMorganTrap: "!A && !B",
    accessOriginal: "!(esta_autenticado && (es_admin || tiene_permiso))",
    accessExpanded: "!esta_autenticado || (!es_admin && !tiene_permiso)",
    accessVarLabels: {
      auth: "esta_autenticado",
      isAdmin: "es_admin",
      hasPerm: "tiene_permiso",
    },
    implication: "implies(A, B)",
    contrapositive: "implies(!B, !A)",
    converse: "implies(B, A)",
    quantAll: "∀u: u.active_sessions >= 1",
    quantSome: "∃u: !(u.active_sessions >= 1)",
    quantNegationNote:
      "¬(∀u P(u)) ≡ ∃u ¬P(u). Bajo el tipo u64 (enteros finitos 0..2⁶⁴-1), !(s >= 1) equivale a s == 0",
    codeTitle: "Contratos de referencia en Blood (early pre-alpha)",
    codeDesc:
      "Contrastado con anomalyco/blood (docs/guide/language.md y README.md, rama dev, early pre-alpha): usa pub struct, str, u64 (subconjunto finito no negativo) y service sin cuerpo; omitir needs { ... } indica pureza. describe_value se omite porque los tipos suma en Blood difieren de las uniones TS.",
    codeStub: `pub struct AccessInput {
    esta_autenticado: bool,
    es_admin: bool,
    tiene_permiso: bool,
}

// Estructura de dominio de ejemplo para P1-E1-M01 (cuantificadores no incluidos en service)
pub struct UserSession {
    name: str,
    active_sessions: u64,
}

// Sin cláusula needs { ... }: firmas puras (referencia anomalyco/blood README.md)
service LogicContracts {
    fn can_access_negated(input: AccessInput) -> bool
    fn implies(a: bool, b: bool) -> bool
    fn contrapositive(a: bool, b: bool) -> bool
}`,
    codeCommands: ["npm run test:ts", "npm run test:py"],
    codeStatusNote:
      "Blood está en early pre-alpha sin compilador instalado en este repositorio; los retos ejecutables permanecen en TypeScript y Python.",
  },
};

export function formatBool(value: boolean, notation: LogicNotation): string {
  return value ? notation.boolTrue : notation.boolFalse;
}

export function evalDeMorganAnd(a: boolean, b: boolean): boolean {
  return !(a && b);
}

export function evalDeMorganDisjunction(a: boolean, b: boolean): boolean {
  return !a || !b;
}

export function evalDeMorganTrap(a: boolean, b: boolean): boolean {
  return !a && !b;
}

export function evalAccessOriginal(
  auth: boolean,
  isAdmin: boolean,
  hasPerm: boolean,
): boolean {
  return !(auth && (isAdmin || hasPerm));
}

export function evalAccessExpanded(
  auth: boolean,
  isAdmin: boolean,
  hasPerm: boolean,
): boolean {
  return !auth || (!isAdmin && !hasPerm);
}

export function evalImplies(a: boolean, b: boolean): boolean {
  return !a || b;
}

export function evalContrapositive(a: boolean, b: boolean): boolean {
  return b || !a;
}

export function evalConverse(a: boolean, b: boolean): boolean {
  return !b || a;
}

export function evalAllActive(sessions: readonly number[]): boolean {
  return sessions.every((count) => count >= 1);
}

export function evalAnyInactive(sessions: readonly number[]): boolean {
  return sessions.some((count) => !(count >= 1));
}
