export type NotationId = "formal" | "typescript" | "python" | "blood";
export type LogicTab = "demorgan" | "implication" | "quantifiers" | "code";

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
    quantSome: "∃u ∈ U, activeSessions(u) = 0",
    quantNegationNote: "¬(∀u P(u)) ≡ ∃u ¬P(u) sobre U con activeSessions ∈ ℕ",
    codeTitle: "Especificación formal y verificación local",
    codeDesc:
      "Primero fija el contrato lógico sin depender de sintaxis. Después tradúcelo a mano en TypeScript estricto dentro de practice/typescript/P1-E1-M01/logic.ts.",
    codeStub: `Contrato de acceso (3 variables booleanas)
  canAccessNegated(auth, admin, permiso) : bool
    equivalente sin negación externa a ¬(auth ∧ (admin ∨ permiso))

Contrato de implicación
  implies(A, B) : bool          ≡ A → B
  contrapositive(A, B) : bool   ≡ ¬B → ¬A

Contrato de cuantificadores sobre lista finita U (activeSessions ∈ ℕ)
  everyUserHasActiveSession(U) : bool        ≡ ∀u ∈ U, activeSessions(u) ≥ 1
  negatedEveryUserHasActiveSession(U) : bool ≡ ∃u ∈ U, activeSessions(u) = 0

Contrato de discriminación por tipo
  describeValue(v : string | number | bool) : string`,
    codeCommands: [
      "npm run typecheck",
      "node --test practice/typescript/P1-E1-M01/logic.test.ts",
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
    quantSome: "∃u: u.activeSessions === 0",
    quantNegationNote:
      "!users.every(u => u.activeSessions >= 1) === users.some(u => u.activeSessions === 0)",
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
    quantSome: "∃u: u.active_sessions == 0",
    quantNegationNote:
      "not all(u.active_sessions >= 1 for u in users) == any(u.active_sessions == 0 for u in users)",
    codeTitle: "Contratos equivalentes en Python 3.12",
    codeDesc:
      "En Fase 1 la suite ejecutable de P1-E1-M01 corre en TypeScript y la de P2-E2-M01 corre en TypeScript y Python. Estas firmas evitan sombrear input() y usan Sequence para colecciones de solo lectura.",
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
def describe_value(value: str | int | float | bool) -> str: ...`,
    codeCommands: ["node --test practice/typescript/P1-E1-M01/logic.test.ts"],
    codeStatusNote:
      "La suite Python ejecutable actual (`npm run test:py`) verifica P2-E2-M01; P1-E1-M01 se ejecuta en TypeScript.",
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
    quantSome: "∃u: u.active_sessions == 0",
    quantNegationNote: "!every_user_active(users) == has_inactive_user(users)",
    codeTitle: "Contratos de referencia en Blood (early pre-alpha)",
    codeDesc:
      "Blood separa funciones puras de efectos secundarios (omitir needs { ... } indica pureza). Se modela como trait de solo firmas para no inventar cuerpos ni métodos de stdlib; describe_value se omite porque los tipos suma en Blood difieren de las uniones TS.",
    codeStub: `struct AccessInput {
    esta_autenticado: bool,
    es_admin: bool,
    tiene_permiso: bool,
}

struct UserSession {
    name: String,
    active_sessions: i32,
}

// Sin cláusula needs { ... }: firmas puras (solo referencia sintáctica)
trait LogicContracts {
    fn can_access_negated(input: AccessInput) -> bool;
    fn implies(a: bool, b: bool) -> bool;
    fn contrapositive(a: bool, b: bool) -> bool;
}`,
    codeCommands: ["npm run test:ts"],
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
