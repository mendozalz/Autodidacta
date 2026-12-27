"""P2-E2-M01 — Track Python DS (puro, sin numpy ni IA generadora).

Implementa las funciones usando únicamente stdlib de Python y verifica paridad
numérica (tolerancia 1e-6) frente a tu implementación en TypeScript estricto.

Verificación:
    npm run test:py
"""

from typing import Sequence

Vector = Sequence[float]
Matrix = Sequence[Vector]


def dot(u: Vector, v: Vector) -> float:
    """Producto punto entre dos vectores de igual longitud no vacía.

    Raises:
        ValueError: si algún vector está vacío o sus longitudes difieren.
    """
    raise NotImplementedError("TODO: implementar dot en Python puro")


def matvec(matrix: Matrix, vector: Vector) -> list[float]:
    """Multiplicación matriz (m x k) por vector columna (k).

    Raises:
        ValueError: si la matriz está vacía, es irregular (ragged) o incompatible.
    """
    raise NotImplementedError("TODO: implementar matvec en Python puro")


def matmul(a: Matrix, b: Matrix) -> list[list[float]]:
    """Multiplicación de matrices A (m x k) por B (k x n).

    Raises:
        ValueError: si alguna matriz está vacía, tiene filas vacías/irregulares o cols(A) != rows(B).
    """
    raise NotImplementedError("TODO: implementar matmul en Python puro")


def linear_layer(weights: Matrix, inp: Vector, bias: Vector) -> list[float]:
    """Capa lineal mínima: y = Wx + b (equivalente a linearLayer en TS).

    Raises:
        ValueError: si weights, inp o bias tienen dimensiones incompatibles o vacías.
    """
    raise NotImplementedError("TODO: implementar linear_layer en Python puro")
