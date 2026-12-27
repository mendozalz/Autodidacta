// P2-E2-M01 — Zona limpia (TypeScript estricto, sin `any` ni IA generadora).
// Implementa cada función a partir de tus derivaciones en `by_hand.md`.
// Verificación:
//   npm run typecheck
//   npm run test:ts

export type Vector = readonly number[];
export type Matrix = readonly Vector[];

/**
 * Producto punto entre dos vectores de igual longitud no vacía.
 * @throws {RangeError} Si algún vector está vacío o sus longitudes difieren.
 */
export function dot(u: Vector, v: Vector): number {
  void u;
  void v;
  throw new Error("TODO: implementar dot en zona limpia");
}

/**
 * Multiplicación matriz (m x k) por vector columna (k).
 * @throws {RangeError} Si la matriz está vacía, es irregular (ragged) o no coincide con `vector.length`.
 */
export function matvec(matrix: Matrix, vector: Vector): number[] {
  void matrix;
  void vector;
  throw new Error("TODO: implementar matvec en zona limpia");
}

/**
 * Multiplicación de matrices A (m x k) por B (k x n).
 * @throws {RangeError} Si alguna matriz está vacía, tiene filas vacías/irregulares o `cols(A) !== rows(B)`.
 */
export function matmul(a: Matrix, b: Matrix): number[][] {
  void a;
  void b;
  throw new Error("TODO: implementar matmul en zona limpia");
}

/**
 * Capa lineal mínima: y = Wx + b.
 * @throws {RangeError} Si `weights`, `input` o `bias` tienen dimensiones incompatibles o vacías.
 */
export function linearLayer(weights: Matrix, input: Vector, bias: Vector): number[] {
  void weights;
  void input;
  void bias;
  throw new Error("TODO: implementar linearLayer en zona limpia");
}
