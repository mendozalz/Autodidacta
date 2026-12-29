# `P1-E1-M01` — Proposiciones, Cuantificadores y Pruebas (con *Type Narrowing* TS)

> **Etapa:** `E1` · **Pilar:** `P1` (Lógica y Pensamiento Formal) · **Duración estimada:** `5 h`
> **Prerequisitos:** `P1-E0-M01` (`verified`, `0/5` honesto — se enseña **desde cero**)
> **Recursos vinculados:** `RES-003` (Einstickman), `RES-005` (MIT 6.042J Lec 1)
> **Mesa interactiva:** ejecuta `npm run lab` y abre la vista **Lógica `P1-E1-M01`**.

## Ficha de la Lección

- **Introducción:** construye las bases de lógica clásica (proposiciones, Leyes de De Morgan, implicación material, contrapositivo y cuantificadores) desde cero y de forma independiente del lenguaje antes de pasar a código.
- **Qué aprenderás:**
  - Evaluar tablas de verdad `2×2` y `3` variables y aplicar las Leyes de De Morgan sin errores.
  - Distinguir implicación material (`A → B`), contrapositivo, recíproco y verdad vacua.
  - Negar cuantificadores universales y existenciales explicando el dominio supuesto (`ℕ` frente a valores generales).
  - Traducir reglas lógicas a contratos verificables con *type narrowing* en TypeScript estricto y Python 3.12 (`PEP 285`).
- **Para qué sirve en la vida real y qué carreras abarca:** reglas de autorización (`RBAC`/`ABAC`), filtros SQL `WHERE`, pipelines de datos, invariantes de negocio, tests basados en propiedades y diseño de máquinas de estado. Abarca **Backend / Frontend / Mobile (React Native)**, **Data Engineering y SQL**, **QA / SDET y Verificación Formal**, **Seguridad / AppSec** y **Compiladores y Sistemas**.
- **Contrastes externos verificados:**
  - `RES-005` (video oficial, 44 min): [Lec 1 | MIT 6.042J Mathematics for Computer Science, Fall 2010 — Prof. Tom Leighton](https://www.youtube.com/watch?v=L3LMbpZIKhQ).
  - `RES-003`: [Einstickman — Cómo estudiar matemáticas desde cero](https://www.youtube.com/watch?v=1WTzR3hHZxA) (encuadre de intuición antes del formalismo).
- **Aporte de rigor (trampa real y señal de dominio):**
  - *Trampa habitual:* negar conjunciones distribuyendo mal el operador, confundir el recíproco con el contrapositivo (comprueba qué combinaciones de verdad los separan) o asumir sin verificar qué devuelve un cuantificador universal sobre una lista vacía.
  - *Señal de dominio:* derivas en papel las equivalencias y el contraejemplo mínimo sin consultar apuntes y pasas la suite TDD principal en TypeScript con `ai_assistance: none` (y opcionalmente su paridad en Python 3.12).

## Encuadre Pedagógico (5 Momentos — `RES-003`)

1. **Motivación real (antes de cualquier símbolo):** en una app React Native o API TypeScript, muchos errores sutiles nacen de una condición `if` mal negada, un filtro `.every()`/`.some()` que hace lo contrario de lo que pensabas, o asumir que "si pasa B entonces pasó A".
2. **Intuición visual antes que formalismo:**
   - **Leyes de De Morgan** se ven como dos interruptores en serie (`&&`, puerta AND) o en paralelo (`||`, puerta OR). Si quieres que falle una condición compuesta con `&&`, basta con que **uno** falle (`||`). Si quieres que falle una con `||`, tienen que fallar **los dos** (`&&`).
   - **Implicación `A → B`** se entiende como una **promesa**: *"si llueve (`A`), el suelo está mojado (`B`)"*. Solo se rompe la promesa cuando **llueve (`V`) y el suelo está seco (`F`)**.
     - El **contrapositivo (`¬B → ¬A`)** es la misma promesa vista al revés: *"si el suelo está seco, entonces no llovió"*. Siempre dice lo mismo.
     - El **recíproco (`B → A`)** es una trampa distinta: *"si el suelo está mojado, entonces llovió"*. Falso: pudo haber pasado un camión de riego.
   - **Cuantificadores** ya los usas en JavaScript:
     - `∀` (*para todo*) = `.every(...)` — exige que **todos** cumplan. Para demostrar que es falso, basta **1 solo contraejemplo**.
     - `∃` (*existe al menos uno*) = `.some(...)` — exige que **al menos uno** cumpla. Para demostrar que es falso, **ninguno** debe cumplir (`!x`).
   - ***Type narrowing* en TypeScript** es una prueba lógica verificada por el compilador: cuando escribes `typeof x === "string"`, descartas `number | boolean` y TS demuestra qué casos quedan vivos en esa rama.
3. **Progresión inteligente:** primero interactúas con tablas de 4 filas e interruptores en `lab-ui/` (o en papel en [by_hand.md](by_hand.md)), luego traduces las mismas ideas a funciones puras en TypeScript estricto (`practice/typescript/P1-E1-M01/`).
4. **Contraejemplo / ruptura de hipótesis:** *¿por qué `!(A && B)` NO es `!A && !B`? ¿Y qué devuelve `[].every(fn)` en JavaScript (verdad vacua)?*
5. **Conexión y evaluación cualitativa:** conecta lógica formal con React Native, filtros de datos y seguridad de tipos TS; se cierra en [synthesis.md](synthesis.md) ante *Modo Revisor Adversarial*.

## Las 4 Etapas y Rutas de Trabajo

- **`by_hand`:** mesa interactiva en `lab-ui/` y/o papel con [by_hand.md](by_hand.md).
- **`from_scratch` (zona limpia, sin IA generadora):**
  - TypeScript estricto: `practice/typescript/P1-E1-M01/logic.ts` y `logic.test.ts` (`npm run typecheck` + `node --test practice/typescript/P1-E1-M01/logic.test.ts`).
  - Python 3.12 puro: `practice/python_ds/P1-E1-M01/logic.py` y `test_logic.py` (`python3 -m unittest -v practice/python_ds/P1-E1-M01/test_logic.py`).
- **`under_the_hood`:** [under_the_hood.md](under_the_hood.md) — cortocircuito en V8/Node y estrechamiento de tipos en `tsc`.
- **`synthesis`:** [synthesis.md](synthesis.md) — explicación Feynman, contraejemplo y checklist de cierre.
