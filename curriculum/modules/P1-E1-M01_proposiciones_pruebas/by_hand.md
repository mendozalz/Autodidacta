# `by_hand` — De Morgan, Implicación, Cuantificadores y Contraejemplos

> **Regla anti-atajo:** resuelve en la mesa interactiva `lab-ui/` (`npm run lab`) o en papel **antes** de abrir `practice/typescript/P1-E1-M01/logic.ts`. Aquí no hay respuestas escritas.

## Ejercicio 1 — Ley de De Morgan (2 variables)
Construye una tabla de 4 filas (`(V,V)`, `(V,F)`, `(F,V)`, `(F,F)`) para `A` y `B`, y completa manualmente estas columnas:
1. `!(A && B)`
2. `!A || !B`
3. `!A && !B` *(el error más común)*

Marca en qué fila(s) difieren las columnas 1 y 3.

## Ejercicio 2 — De Morgan paso a paso (3 variables)
Aplica De Morgan **de afuera hacia adentro**, una capa por línea, a la condición:
`!(estaAutenticado && (esAdmin || tienePermiso))`

Luego elige 2 combinaciones concretas de `(estaAutenticado, esAdmin, tienePermiso)` para comprobar que tu expresión final da el mismo resultado que la original.

## Ejercicio 3 — Implicación, contrapositivo y recíproco
Con la frase: *"Si un número entero `n` es divisible entre 4 (`A`), entonces `n` es par (`B`)."*
1. Completa la tabla de verdad de `A → B`, `¬B → ¬A` y `B → A`.
2. Escribe en español el **contrapositivo** y el **recíproco**.
3. Da un número entero `n` concreto que funcione como **contraejemplo** del recíproco.

## Ejercicio 4 — Negación de cuantificadores (`∀` / `∃`)
Considera la frase: *"Para todo usuario `u` en la lista, existe al menos una sesión `s` activa."*
1. Tradúcela mentalmente a JS/TS usando `.every(...)` y `.some(...)`.
2. Escribe **el caso mínimo** (cuántos usuarios y cuántas sesiones) que hace falsa la frase.
3. Escribe la negación exacta en español y usando `∃` / `∀`.

## Ejercicio 5 — Ruptura de hipótesis (`RES-003`)
1. En JavaScript, ¿qué devuelve `[].every(u => u.active)` y qué devuelve `[].some(u => u.active)`? Escribe tu predicción y por qué antes de probarlo en Node.
