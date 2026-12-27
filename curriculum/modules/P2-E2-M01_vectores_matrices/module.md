# `P2-E2-M01` — Vectores, Producto Punto, Matrices `2×2`/`3×3` y `Wx + b`

> **Etapa:** `E2` · **Pilar:** `P2` (Matemática *By Hand*) · **Duración estimada:** `6 h`
> **Prerequisitos:** `P2-E1-M01` *(como piloto en `Fase 1`, requiere además TS básico verificado en `P4-E0-M01`)*
> **Recursos vinculados:** `RES-001` (*AI by Hand*), `RES-003` (Einstickman)

## Encuadre Pedagógico (5 Momentos — `RES-003`)

1. **Motivación histórica / problema real:** resolver sistemas de ecuaciones lineales y describir transformaciones geométricas (rotar, escalar, proyectar) sin recalcular cada coordenada por separado cada vez que cambia una entrada.
2. **Intuición visual / geométrica:** cada fila `w_i` de la matriz `W` define una dirección. Multiplicar `Wx` mide cuánto se alinea `x` con cada fila (`w_i · x`, es decir, la proyección escalar de `x` sobre `w_i`, escalada por `||w_i||`). Sumar `+ b` desplaza el origen.
3. **Progresión inteligente:** empiezas con rejillas `2×2` y `3×3` en papel (`by_hand.md`), luego construyes tus funciones puras en TypeScript estricto y las contrastas con Python DS (`from_scratch`).
4. **Contraejemplo / ruptura de hipótesis:** *¿qué ocurre si `W` es `2×3` y `x` tiene dimensión `2`? ¿Y por qué `AB` no siempre es igual a `BA`?*
5. **Conexión y evaluación cualitativa:** une álgebra lineal con transformaciones 2D en React Native y capas lineales en Data Science/ML; se defiende en `synthesis.md` ante *Modo Revisor Adversarial*.

## Las 4 Etapas y Rutas de Trabajo

- **`by_hand`:** [by_hand.md](by_hand.md) — rejillas manuales y perturbación estilo `RES-001`.
- **`from_scratch` (zona limpia, sin IA generadora ni `numpy`):**
  - Base principal TS estricto: `practice/typescript/P2-E2-M01/linalg.ts` y `linalg.test.ts` (`npm run typecheck` + `npm run test:ts`).
  - Paridad Python DS: `practice/python_ds/P2-E2-M01/linalg.py` y `test_linalg.py` (`npm run test:py`, tolerancia `1e-6`).
- **`under_the_hood`:** [under_the_hood.md](under_the_hood.md) — memoria contigua (`Float64Array` vs `number[][]`) y `python3 -m dis`.
- **`synthesis`:** [synthesis.md](synthesis.md) — explicación Feynman, contraejemplo y defensa adversarial.
