// P1-E1-M01 — Zona limpia (TypeScript estricto, sin `any` ni IA generadora).
// Implementa cada función a partir de tus derivaciones en `lab-ui/` o `by_hand.md`.
// Verificación:
//   npm run typecheck
//   node --test practice/typescript/P1-E1-M01/logic.test.ts

export interface AccessInput {
  readonly estaAutenticado: boolean;
  readonly esAdmin: boolean;
  readonly tienePermiso: boolean;
}

export interface UserSession {
  readonly name: string;
  readonly activeSessions: number;
}

/**
 * Debe devolver exactamente el equivalente sin `!` externo de:
 * `!(estaAutenticado && (esAdmin || tienePermiso))`
 * usando Leyes de De Morgan.
 */
export function canAccessNegated(input: AccessInput): boolean {
  void input;
  throw new Error("TODO: implementar canAccessNegated usando De Morgan");
}

/** Implicación lógica A -> B ("si A, entonces B"). */
export function implies(a: boolean, b: boolean): boolean {
  void a;
  void b;
  throw new Error("TODO: implementar implies");
}

/** Contrapositivo de A -> B (¬B -> ¬A). */
export function contrapositive(a: boolean, b: boolean): boolean {
  void a;
  void b;
  throw new Error("TODO: implementar contrapositive");
}

/**
 * Cuantificador: "Para todo usuario u, existe al menos una sesión activa".
 * Debe manejar correctamente el caso de lista vacía (verdad vacua).
 */
export function everyUserHasActiveSession(users: readonly UserSession[]): boolean {
  void users;
  throw new Error("TODO: implementar everyUserHasActiveSession");
}

/**
 * Negación lógica exacta de `everyUserHasActiveSession(users)`
 * usando `.some(...)` (no limitarse a negar la llamada anterior).
 */
export function negatedEveryUserHasActiveSession(users: readonly UserSession[]): boolean {
  void users;
  throw new Error("TODO: implementar negatedEveryUserHasActiveSession");
}

/**
 * Type narrowing estricto sobre una unión:
 * - string  -> `texto:${value.length}`
 * - number  -> `numero:${value}`
 * - boolean -> `booleano:${value ? "V" : "F"}`
 */
export function describeValue(value: string | number | boolean): string {
  void value;
  throw new Error("TODO: implementar describeValue con type narrowing");
}
