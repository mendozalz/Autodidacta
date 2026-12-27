# `under_the_hood` — Memoria Contigua (`Float64Array`) y Bytecode (`dis`)

## 1. Predicción (escribe ANTES de ejecutar nada)
1. En JavaScript/TypeScript, un `number[][]` de `100×100` ¿ocupa un solo bloque contiguo de memoria? ¿En qué se diferencia de un `Float64Array` de longitud `10000`?
2. En Python, dentro del bucle de `dot(u, v)`, ¿qué tipo de operaciones extra ejecuta el intérprete (CPython) comparado con un bucle C sobre `double*`?

## 2. Experimento en Node / TypeScript
- Crea un experimento temporal en tu terminal (o scratch local sin contaminar `linalg.ts`) que almacene una matriz `rows × cols` en un `Float64Array` plano usando indexación *row-major* (`idx = row * cols + col`).
- Comprueba que leer `(row, col)` devuelve el mismo valor que tu `number[][]` en los ejercicios de `by_hand.md`.
- Anota cuántos bytes ocupa el buffer con `.byteLength` y cómo cambian los saltos de memoria al recorrer por filas vs. por columnas.

## 3. Experimento en Python 3.12 (tras completar `from_scratch`)
- Ejecuta:
  ```bash
  python3 -c "import dis, sys; sys.path.append('practice/python_ds/P2-E2-M01'); import linalg; dis.dis(linalg.dot)"
  ```
- Identifica `BINARY_OP` y el coste de iterar listas de objetos `float` (también puedes inspeccionar `sys.getsizeof(m)` e `id(m[0])`, `id(m[1])` en una lista de listas).

## 4. Registro de Hallazgos
- Predicción vs. realidad en JS/TS:
  - *(tu nota)*
- Predicción vs. realidad en Python:
  - *(tu nota)*
- Por qué `numpy` (y los buffers tipados) son mucho más rápidos que listas anidadas:
  - *(tu nota)*
