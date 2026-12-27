import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { dot, matvec, matmul, linearLayer } from "./linalg.ts";

const TOL = 1e-6;

function assertClose(actual: number, expected: number, tol = TOL): void {
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `Esperado ${expected} ± ${tol}, recibido ${actual}`,
  );
}

function assertVecClose(actual: readonly number[], expected: readonly number[]): void {
  assert.equal(actual.length, expected.length, `Longitudes distintas: ${actual.length} vs ${expected.length}`);
  for (let i = 0; i < expected.length; i += 1) {
    assertClose(actual[i]!, expected[i]!);
  }
}

function assertMatClose(actual: readonly (readonly number[])[], expected: readonly (readonly number[])[]): void {
  assert.equal(actual.length, expected.length, `Filas distintas: ${actual.length} vs ${expected.length}`);
  for (let i = 0; i < expected.length; i += 1) {
    assertVecClose(actual[i]!, expected[i]!);
  }
}

describe("P2-E2-M01 — linalg (TypeScript estricto)", () => {
  it("calcula dot en 2D y 3D", () => {
    assertClose(dot([2, -1], [1, 3]), -1);
    assertClose(dot([1, 0, -2], [4, 7, 3]), -2);
  });

  it("rechaza dot con dimensiones incompatibles o vacías", () => {
    assert.throws(() => dot([1, 2], [1, 2, 3]), RangeError);
    assert.throws(() => dot([], []), RangeError);
  });

  it("calcula matvec 2x2", () => {
    const W = [
      [1, 3],
      [-2, 4],
    ];
    assertVecClose(matvec(W, [2, -1]), [-1, -8]);
  });

  it("calcula linearLayer (Wx + b) y su perturbación", () => {
    const W = [
      [1, 3],
      [-2, 4],
    ];
    const x = [2, -1];
    const b = [0, 1];
    assertVecClose(linearLayer(W, x, b), [-1, -7]);

    const Wperturbed = [
      [1, 5],
      [-2, 4],
    ];
    assertVecClose(linearLayer(Wperturbed, x, b), [-3, -7]);
  });

  it("rechaza matvec y linearLayer con dimensiones inválidas, ragged o vacías", () => {
    assert.throws(() => matvec([[1, 2, 3], [4, 5, 6]], [1, 2]), RangeError);
    assert.throws(() => matvec([[1, 2], [3]], [1, 2]), RangeError);
    assert.throws(() => matvec([[]], []), RangeError);
    assert.throws(() => matvec([], [1, 2]), RangeError);
    assert.throws(() => linearLayer([[1, 2], [3, 4]], [1, 2], [0]), RangeError);
    assert.throws(() => linearLayer([[1, 2], [3, 4]], [1], [0, 0]), RangeError);
    assert.throws(() => linearLayer([], [1, 2], []), RangeError);
  });

  it("calcula matmul (2x3) x (3x2), 3x3 y valida no conmutatividad AB != BA", () => {
    const A = [
      [1, 2, -1],
      [0, 3, 2],
    ];
    const B = [
      [2, 1],
      [-1, 0],
      [4, 3],
    ];
    assertMatClose(matmul(A, B), [
      [-4, -2],
      [5, 6],
    ]);

    const P = [
      [1, 1],
      [0, 1],
    ];
    const Q = [
      [1, 0],
      [1, 1],
    ];
    const PQ = matmul(P, Q);
    const QP = matmul(Q, P);
    assertMatClose(PQ, [
      [2, 1],
      [1, 1],
    ]);
    assertMatClose(QP, [
      [1, 1],
      [1, 2],
    ]);
    assert.notDeepEqual(PQ, QP);

    // Caso 3x3 mínimo (valores en {-1, 0, 1})
    const M = [
      [1, 0, -1],
      [0, 1, 0],
      [1, -1, 0],
    ];
    const N = [
      [0, 1, 0],
      [1, 0, -1],
      [-1, 0, 1],
    ];
    assertMatClose(matmul(M, N), [
      [1, 1, -1],
      [1, 0, -1],
      [-1, 1, 1],
    ]);

    // Caso independiente no visto en by_hand.md: multiplicación por identidad 3x3
    const I3 = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ];
    assertMatClose(matmul(M, I3), M);
  });

  it("rechaza matmul con dimensiones incompatibles, matriz ragged o vacía", () => {
    assert.throws(() => matmul([[1, 2]], [[1, 2]]), RangeError);
    assert.throws(() => matmul([[1, 2], [3]], [[1], [2]]), RangeError);
    assert.throws(() => matmul([[1, 2]], [[1], [2, 3]]), RangeError);
    assert.throws(() => matmul([[]], [[]]), RangeError);
    assert.throws(() => matmul([], [[1]]), RangeError);
  });
});
