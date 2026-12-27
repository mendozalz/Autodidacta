# `by_hand` — Rejillas `2×2`/`3×3`, `Wx + b` y Contraejemplos

> **Regla anti-atajo:** resuelve en papel, pizarra o tabla propia **antes** de abrir `practice/`. No pidas la fórmula despejada a la IA sin tu intento previo (compuerta de 3 líneas).

## Ejercicio 1 — Producto punto (`2D` y `3D`)
Calcula a mano:
1. `u = [2, -1]`, `v = [1, 3]` → `u · v = ?`
2. `a = [1, 0, -2]`, `b = [4, 7, 3]` → `a · b = ?`
3. Inventa un vector `w ≠ [0, 0]` tal que `u · w = 0`. ¿Qué ángulo forman geométricamente?

## Ejercicio 2 — Capa lineal `y = Wx + b` (`2×2`)
Dadas `x = [2, -1]`, `W = [[1, 3], [-2, 4]]`, `b = [0, 1]`:
1. Calcula `y` paso a paso en una rejilla de filas/columnas.
2. **Perturbación (*AI by Hand*, `RES-001`):** si cambias `W[0][1]` de `3` a `5`, **predice antes de recalcular** cuánto cambia cada componente de `y` y por qué.

## Ejercicio 3 — Multiplicación de matrices (`2×3 × 3×2`, `2×2` y `3×3`)
1. Dadas `A = [[1, 2, -1], [0, 3, 2]]` y `B = [[2, 1], [-1, 0], [4, 3]]`:
   - Determina primero las dimensiones de `AB`.
   - Calcula `AB` celda por celda.
2. Elige `P = [[1, 1], [0, 1]]` y `Q = [[1, 0], [1, 1]]`. Calcula `PQ` y `QP`.
3. Dadas `M = [[1, 0, -1], [0, 1, 0], [1, -1, 0]]` y `N = [[0, 1, 0], [1, 0, -1], [-1, 0, 1]]`, calcula `MN` celda por celda (solo valores `-1`, `0`, `1`).

## Ejercicio 4 — Contraejemplos y ruptura de hipótesis (`RES-003`)
1. Intenta calcular `Wx` con `W` de forma `2×3` y `x` de longitud `2`. ¿Qué suposición falla exactamente?
2. Con el resultado de `PQ` vs `QP`, explica en 2 líneas por qué el orden importa (como rotar antes de escalar vs. escalar antes de rotar).
