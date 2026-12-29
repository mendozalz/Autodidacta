# `P2-E2-M01` — Vectores, Producto Punto, Matrices `2×2`/`3×3` y `Wx + b`

> **Etapa:** `E2` · **Pilar:** `P2` (Matemática *By Hand*) · **Duración estimada:** `6 h`
> **Prerequisitos:** `P2-E1-M01` *(como piloto en `Fase 1`, requiere además TS básico verificado en `P4-E0-M01`)*
> **Recursos vinculados:** `RES-001` (*AI by Hand*), `RES-003` (Einstickman), `RES-006` (3Blue1Brown Cap. 9), `RES-007` (MIT 18.06 Lec 3)

## Ficha de la Lección

- **Introducción:** domina la multiplicación matriz-vector y la capa afín mínima `y = Wx + b` con rejillas pequeñas a mano antes de usar librerías numéricas o frameworks de ML.
- **Qué aprenderás:**
  - Calcular a mano el producto punto, `Wx` y `AB` para matrices `2×2` y `3×3` sin calculadora.
  - Interpretar `Wx` tanto por filas (`wᵢᵀx = ||wᵢ|| ||x|| cos(θ)` cuando `wᵢ ≠ 0` y `x ≠ 0`) como por combinación lineal de columnas.
  - Predecir el impacto de perturbar un peso en `W` o un sesgo en `b` sobre el vector de salida.
  - Implementar `dot`, `matvec`, `matmul` y `linearLayer` con validación de dimensiones en TypeScript y Python puro.
- **Para qué sirve en la vida real y qué carreras abarca:** capas densas y proyecciones de *embeddings* en IA/LLMs, transformaciones 2D/3D (rotación, escala, cámara) en gráficos y animaciones móviles, sistemas de recomendación/búsqueda vectorial y regresión lineal multivariada. Abarca **Data Science / Machine Learning**, **AI Engineering**, **Gráficos / Game Dev**, **Robótica / Visión por Computadora** y **Finanzas Cuantitativas**.
- **Contrastes externos verificados:**
  - `RES-006` (video oficial, 15 min): [Dot products and duality | Chapter 9, Essence of linear algebra — 3Blue1Brown](https://www.youtube.com/watch?v=LyGKycYT2v0).
  - `RES-007` (video oficial, 47 min): [3. Multiplication and Inverse Matrices (MIT 18.06) — Prof. Gilbert Strang](https://www.youtube.com/watch?v=FX4C-JpTFgY).
  - `RES-001`: [AI by Hand — Prof. Tom Yeh](https://byhand.ai).
- **Aporte de rigor (trampa real y señal de dominio):**
  - *Trampa habitual:* tratar las matrices como cajas negras de NumPy/PyTorch, mezclar dimensiones (`2×3` por `2×1`), suponer que `AB` siempre iguala a `BA` o ignorar el caso `wᵢ = 0` / `x = 0` al hablar de `cos(θ)`.
  - *Señal de dominio:* calculas `y = Wx + b` y el efecto de una perturbación en papel sin errores, y pasas las suites TS y Python con paridad numérica `1e-6`.

## Encuadre Pedagógico (5 Momentos — `RES-003`)

1. **Motivación histórica / problema real:** resolver sistemas de ecuaciones lineales y describir transformaciones geométricas (rotar, escalar, proyectar) sin recalcular cada coordenada por separado cada vez que cambia una entrada.
2. **Intuición visual / geométrica:** cada fila `wᵢ` de la matriz `W` define una dirección. Cuando `wᵢ ≠ 0` y `x ≠ 0`, el producto `wᵢᵀx = ||wᵢ|| ||x|| cos(θ)` mide la alineación con `x` escalada por `||wᵢ||` (si alguno es `0`, el producto es `0`). Sumar `+ b` desplaza el resultado (envía `0` a `b`).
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
