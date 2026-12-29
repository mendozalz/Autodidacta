# Diagnóstico Sin Ego `E0` — `P1` Lógica y Pensamiento Formal

> **Resultado honesto (`2026-12-28`):** `0/5` temas dominados todavía → `waived_via_e0: false` para `P1-E1-M01` y `P1-E1-M02`. Ambos se aprenden desde cero con intuición, ejemplos reales y práctica interactiva en `lab-ui/`.
> **Reglas:** resuelve sin IA ni buscador. Si no sabes uno, escribe `"no estoy seguro"` — eso es información valiosa, no un fracaso.
> **Criterio de exención (`waived_via_e0`):** los Retos 1–3 evalúan base de `P1-E1-M01` y los Retos 4–5 evalúan base de `P1-E1-M02`. Solo se marca un módulo como eximido si resuelves con rigor sus retos correspondientes tras revisión en *Modo Revisor Adversarial*.

## Reto 1 — Ley de De Morgan
Niega formalmente esta condición sin usar un `!` externo:
`!(estaAutenticado && (esAdmin || tienePermiso))`

## Reto 2 — Negación de cuantificadores
Escribe la negación lógica (en español claro y, si puedes, con `∀`/`∃`) de:
*"Para todo usuario `u` en la lista, existe al menos una sesión `s` activa."*

## Reto 3 — Contrapositivo y contraejemplo
Dada la afirmación: *"Si un número entero `n` es divisible entre 4, entonces `n` es par."*
1. Escribe su **contrapositivo**.
2. Escribe su **recíproco** y di si es verdadero o falso (con un contraejemplo si es falso).

## Reto 4 — Invariante de bucle
Tienes un bucle que recorre un arreglo `nums` buscando el máximo valor (`maxActual = nums[0]`). Escribe **en 1–2 frases** una condición que sea verdadera antes, durante y al terminar cada iteración y que demuestre por qué `maxActual` termina siendo el máximo.

## Reto 5 — FSM en TypeScript estricto
Modela en un trozo corto de código los estados de una petición HTTP (`idle`, `loading`, `success` con `data: string`, `error` con `message: string`) usando una **unión discriminada** y una función que maneje los 4 casos garantizando exhaustividad con `never` (sin `any` ni `default` permisivo).
