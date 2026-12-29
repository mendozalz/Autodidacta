# `under_the_hood` — Cortocircuito en Node/V8 y *Type Narrowing* en `tsc`

## 1. Predicción (antes de ejecutar nada)
1. En `false && funcionCostosa()`, ¿se ejecuta `funcionCostosa()` en JavaScript? ¿Y en `true || funcionCostosa()`?
2. Cuando escribes `if (typeof x === "string")` en TypeScript, ¿qué ocurre con esa comprobación cuando Node 24 ejecuta el archivo `.ts` directamente (*type stripping*)?

## 2. Experimento en Terminal (tras intentar `from_scratch`)
1. Prueba el cortocircuito en Node:
   ```bash
   node -e 'const f = () => { console.log("ejecutada"); return true; }; console.log(false && f(), true || f());'
   ```
2. Crea un caso mental o temporal en `logic.ts` eliminando una rama del `if/else if` de `describeValue(x: string | number | boolean)` y corre `npm run typecheck` para ver cómo `tsc` demuestra (o rechaza) que cubriste todos los tipos.

## 3. Registro de Hallazgos
- Predicción vs. realidad del cortocircuito:
  - *(tu nota)*
- Qué comprueba `tsc` en compilación vs. qué ejecuta Node en runtime:
  - *(tu nota)*
