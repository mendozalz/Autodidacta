# 01 — Ruta de Aprendizaje (`P0`–`P5` / `E0`–`E3`)

Este documento define **qué** se estudia, **en qué orden**, **con qué prerequisitos** y **cómo se demuestra dominio**. Está diseñado para alguien que ya programa (JS/React Native y Python/Data Science), no para un principiante absoluto.

---

## 1. Perfil de Entrada y Diagnóstico Sin Ego

- **Lo que se asume:** sabes leer y escribir código funcional (variables, condicionales, bucles, funciones, estructuras básicas, uso cotidiano de git, librerías y frameworks en JS/React Native y Python). **No** se perderá tiempo explicando qué es un `if` o un `for`.
- **Lo que NO se asume:** soltura algebraica manual, lectura fluida de notación matemática, capacidad de demostrar por qué un algoritmo es correcto, escritura fluida sin autocompletado, ni comprensión interna de runtimes, memoria o binarios.
- **Cómo evita la frustración y el aburrimiento:** `E0` ejecuta un diagnóstico breve y honesto sobre los pilares troncales con mayor riesgo de lagunas de base (`P1`, `P2` y `P4`), además de un chequeo rápido de experiencia previa en `P3` y `P5` dentro de `P0-E0-M01`. Si ya dominas un módulo completo (verificado resolviendo ejercicios cortos sin ayuda), se marca como `verified` con `waived_via_e0: true` y se salta (si solo dominas subtemas parciales, se anota en `notes` dentro del módulo); si hay un hueco real (por ejemplo, manipulación de exponentes, logaritmos o producto matriz-vector), se activa un refuerzo quirúrgico en `E1` sin culpa ni ego.
- **Estrategia de lenguajes (confirmada en v2):** **TypeScript estricto (`strict: true`, sin `any`) sobre fundamentos reales de JavaScript** es la **base principal** de ingeniería, lógica, algoritmos, estructuras, *parsers* y RE web/JS. **Python** se mantiene como **track especializado** de Data Science, verificación numérica y bytecode `dis` (evitando duplicar cada ejercicio en ambos lenguajes).

---

## 2. Mapa Detallado de los 6 Pilares (`P0`–`P5`)

### `P0` — Capacidad de Aprendizaje (Meta-aprendizaje y Consistencia)
- **Bloques temáticos:**
  1. Ilusión de competencia vs. recuperación activa (*active recall*).
  2. Repaso espaciado y práctica intercalada (*interleaving*) entre pilares.
  3. Técnica Feynman operativa: explicar en voz propia sin copiar jerga, detectar huecos y re-derivar.
  4. Descomposición de sesiones de 30–90 min con fricción cognitiva deliberada.
  5. Gestión del error y calibración de confianza (antes vs. después de resolver un ejercicio).
- **Puente a tu stack:** transformar lectura pasiva de docs de React Native o papers/blogs de Data Science en tarjetas de predicción y micro-experimentos verificables.

### `P1` — Lógica y Pensamiento Formal
- **Bloques temáticos:**
  1. Lógica proposicional, tablas de verdad, equivalencias (De Morgan, contrapositivo) y simplificación.
  2. Lógica de predicados (`∀`, `∃`, negación de cuantificadores) y lectura de especificaciones formales.
  3. Técnicas de demostración: directa, contrapositivo, contradicción e inducción matemática.
  4. Invariantes de bucle, pre/postcondiciones y razonamiento de correctitud.
  5. Álgebra booleana y máquinas de estados finitos (FSM).
- **Puente a tu stack:** pasar de `if/else` enmarañados en componentes React Native a FSM explícitas modeladas con **uniones discriminadas y exhaustividad (`never`) en TypeScript estricto**; leer condiciones complejas en filtros de `pandas`/SQL sin errores lógicos; demostrar que un algoritmo propio termina y devuelve lo esperado.

### `P2` — Matemática "By Hand"
- **Bloques temáticos:**
  1. **Bases sin ego:** aritmética de signos/fracciones, potencias, exponencial `e^x`, raíces, logaritmos, trigonometría básica (`sin`, `cos`, ángulos/radianes), manipulación algebraica, funciones y notación sumatoria (`Σ`).
  2. **Matemática discreta y criptografía didáctica (*by hand*):** conjuntos, relaciones, funciones inyectivas/biyectivas, combinatoria básica, aritmética modular, grafos básicos y criptografía elemental inspirada en el rigor analítico de `RES-002` (XOR, RSA minúsculo con primos pequeños e intuición de funciones hash).
  3. **Álgebra lineal visual y manual:** vectores, producto punto, proyección, matrices como transformaciones, multiplicación matriz-vector/matriz-matriz, normas y rango/determinante `2×2`/`3×3`.
  4. **Cálculo diferencial y regla de la cadena:** tasa de cambio, derivadas básicas, derivadas parciales, gradiente y descenso de gradiente ejecutado a mano en 3–5 iteraciones.
  5. **Probabilidad y estadística intuitiva:** probabilidad condicional, teorema de Bayes con tablas de frecuencias, esperanza, varianza, covarianza y distribuciones básicas.
  6. **Puente *AI by Hand*:** regresión lineal/logística (puente DS), capa lineal `Wx + b`, activaciones (ReLU, sigmoide, softmax), función de pérdida, *backpropagation* manual en una red mínima, *embeddings*/similitud coseno y self-attention en matrices `2×2`/`3×3`.
- **Puente a tu stack:** dejar de invocar `.fit()`, `np.dot()`, `softmax()` o `corr()` como fórmulas mágicas en Data Science; entender escalado, transformaciones 2D/animaciones y matrices de interpolación en React Native.

### `P3` — Razonamiento y Resolución de Problemas
- **Bloques temáticos:**
  1. Método Pólya adaptado a ingeniería: entender el problema, invariantes, casos mínimos, plan, ejecución y revisión.
  2. Depuración científica: formular hipótesis falsables, aislar variables, bisección de fallos (*delta debugging*).
  3. Paradigmas algorítmicos: fuerza bruta, divide y vencerás, *greedy*, programación dinámica (memoización → tabulación) y *backtracking*.
  4. Estimación Fermi y órdenes de magnitud (latencia, memoria, throughput, costo asintótico).
  5. Pensamiento sistémico: cuellos de botella, retroalimentación, trade-offs tiempo/espacio y simplicidad vs. sobreingeniería.
- **Puente a tu stack:** depurar fugas de memoria o *jank* de 60 fps en React Native con hipótesis medibles; diagnosticar por qué un pipeline de Data Science es lento o sobreajusta antes de cambiar el modelo al azar.

### `P4` — Programación a Mano y Fundamentos de Computación
- **Bloques temáticos:**
  1. **Katas en "zona limpia":** ejercicios resueltos sin Copilot/autocompletado ni generación de IA, solo editor plano y tests.
  2. **Modelo de memoria y ejecución:** pila (*stack*), montículo (*heap*), referencias vs. valores, representación binaria/complemento a 2, punto flotante IEEE 754 básico.
  3. **Estructuras de datos y algoritmos desde cero:** arrays dinámicos, tablas hash, listas enlazadas, árboles binarios/heaps, grafos (BFS/DFS/Dijkstra) y análisis Big-O real (con mediciones empíricas).
  4. **Mini-proyectos *Build Your Own X*:** evaluador de expresiones / mini-VM, motor autodiff escalar (tipo *micrograd* a mano), mini-servidor HTTP o cliente de protocolos, estructuras de datos persistentes mínimas.
  5. **C mínimo para bajo nivel:** sintaxis esencial, punteros, gestión básica de memoria (`stack`/`heap`), *stack frames* y compilación con `gcc -S`/`-O0` (puente directo hacia RE `L4`).
  6. **Estrategia dual de lenguajes (sin duplicación innecesaria):** **TypeScript estricto (`strict: true`, sin `any`) sobre fundamentos reales de JavaScript** es la base principal en `P1`, `P3`, `P4` y `P5` (`L1`/`L2`-JS), cubriendo *closures* y *typed arrays* (`Float64Array`) en `P4-E1-M01`, *event loop* y estructuras equivalentes en `P4-E2-M01`, y puente nativo/Hermes en `P5-E2-M01`. **Python** se reserva para el **track especializado de Data Science**, verificación científica (`P2`, `P4-E3-M01`) y bytecode `dis` (`P5-E2-M01`), usando puentes cortos entre ambos solo cuando aporten contraste real.
- **Puente a tu stack:** escribir utilidades algorítmicas, sistemas de tipos estrictos, transformaciones de datos y lógica de estado con confianza total aunque te quiten el editor inteligente.

### `P5` — Ingeniería Inversa Ética (Por Capas Progresivas)
> **Regla de oro:** Solo se practica sobre software propio, open-source, retos/crackmes educativos autorizados o capturas de tráfico propias (ver marco ético y aislamiento obligatorio en [plan/03_METODOLOGIA_Y_CO_CREACION.md](03_METODOLOGIA_Y_CO_CREACION.md#5-marco-ético-y-legal-para-ingeniería-inversa-p5)).

- **Capa `L1` — Web, Red y Bundles JS:** HTTP/1.1–2 en texto plano, `curl`, DevTools (Network/Performance/Sources), lectura de JS minificado + *source maps*, inspección de tráfico de APIs propias.
- **Capa `L2` — Bytecode y Runtimes de Alto Nivel:** bytecode de Python con `dis`, objetos en memoria con `sys`/`ctypes`/CPython, inspección de bundles y ejecución en JS (V8/Hermes) y conceptos de JSI/Bridge en React Native.
- **Capa `L3` — Formatos Binarios y Protocolos Byte a Byte:** lectura hexadecimal (`xxd`/`hexdump`), *endianness*, cabeceras de archivos simples (BMP, PNG chunks, SQLite page header, ZIP central directory), construcción de un *parser* mínimo propio en TS y análisis **defensivo** de qué ocurre cuando una cabecera o longitud viene malformada (inspirado en el enfoque de disección de sistemas de `RES-002`, aplicado **exclusivamente** a *parsers* propios y archivos autorizados).
- **Capa `L4` — Binarios Nativos Propios y Bajo Nivel:** compilación de programas pequeños en C (`gcc -O0` vs `-O2`), estructura ELF (`readelf`, `nm`, `strings`), ensamblador x86-64 de lectura (`objdump`), depuración con `gdb`, decompilación básica en Ghidra y *crackmes* educativos autorizados.
- **Puente a tu stack:** saber exactamente qué ocurre entre tu código Python y el intérprete, o entre tu JS de React Native, el bundle Hermes y la llamada HTTP/nativa.

---

## 3. Secuencia Ordenada por Etapas (`E0`–`E3`)

| Etapa | Semanas ref. (Modo Estándar) | Módulos de referencia (26 en total) | Prerequisitos | Criterio de salida (*Definition of Done*) |
| :--- | :--- | :--- | :--- | :--- |
| **`E0` — Diagnóstico Sin Ego y Arranque de Hábito** | Sem. 1–2 | `P0-E0-M01` Sistema de estudio, bitácora y chequeo `P3`/`P5`<br>`P1-E0-M01` Diagnóstico lógico<br>`P2-E0-M01` Diagnóstico matemático<br>`P4-E0-M01` Diagnóstico en zona limpia (sin IA) | Ninguno | Mapa personal de lagunas registrado en `progress.yaml`; 6 sesiones completadas en 2 semanas; 1 explicación Feynman escrita; primer registro anti-impostor guardado |
| **`E1` — Cimientos Sólidos y Desbloqueo Matemático-Lógico** | Sem. 3–10 | `P1-E1-M01` Proposiciones, cuantificadores y pruebas (con *type narrowing* TS)<br>`P1-E1-M02` Inducción, invariantes y FSM (uniones discriminadas/`never`)<br>`P2-E1-M01` Álgebra, potencias, `e^x`, logs, trig. básica y `Σ`<br>`P2-E1-M02` Matemática discreta, modular y criptografía didáctica *by hand*<br>`P3-E1-M01` Pólya y depuración científica<br>`P4-E1-M01` Katas sin IA en TS estricto (base JS), memoria, IEEE 754, *closures* y `Float64Array`<br>`P5-E1-M01` RE `L1`: HTTP, DevTools y JS bundles | `E0` completada (módulos diagnosticados como dominados pueden saltarse como `verified` con `waived_via_e0: true`) | 100% de módulos activos en `verified`; capaz de demostrar una invariante de bucle, simplificar logaritmos/sumatorias a mano, resolver katas medias en TS estricto sin autocompletado e inspeccionar un bundle JS propio + flujo HTTP completo |
| **`E2` — Construcción desde Cero e Inspección Interna** | Sem. 11–26 | `P2-E2-M01` Vectores, producto punto, matrices `2×2`/`3×3` y `Wx + b` (*By Hand* + TS/Python DS)<br>`P2-E2-M02` Derivadas parciales, regla de la cadena y gradiente<br>`P2-E2-M03` Probabilidad, Bayes y estadística desde tablas<br>`P3-E2-M01` Paradigmas algorítmicos y estimación Fermi<br>`P4-E2-M01` Estructuras de datos y grafos desde cero en TS estricto (divisible en lineales/hash + árboles/grafos; *event loop* JS)<br>`P4-E2-M02` Evaluador de expresiones / mini-VM en TS estricto<br>`P4-E2-M03` C mínimo, punteros, *stack frame* y `gcc -S`/`-O0`<br>`P5-E2-M01` RE `L2`: `dis` de Python, runtime JS/Hermes/JSI<br>`P5-E2-M02` RE `L3`: formatos binarios, *parser* hex y análisis defensivo | `P1-E1-M01`, `P1-E1-M02`, `P2-E1-M01`, `P2-E1-M02`, `P3-E1-M01`, `P4-E1-M01`, `P5-E1-M01` (ver DAG; `P2-E2-M01` como piloto requiere TS básico verificado en `P4-E0-M01`) | Multiplicación matricial, `Wx + b` y 3 pasos de gradiente descendente calculados a mano y verificados en TS estricto / Python DS puro (sin `numpy`); mini-VM y al menos 4 estructuras construidas con tests; un programa C propio compilado con `-O0`; bytecode Python (`dis`) y un formato binario real (`BMP`/`PNG`/`SQLite` header) explicados byte a byte |
| **`E3` — Síntesis Profesional: "AI By Hand", Sistemas y RE de Binarios** | Sem. 27–40+ | `P2-E3-M01` Regresión lineal/logística (puente DS), MLP, activaciones y *backpropagation* a mano<br>`P2-E3-M02` *Embeddings*, similitud coseno y *self-attention* `2×2`/`3×3`<br>`P4-E3-M01` Motor autodiff escalar desde cero (Python puro) + puente a Data Science<br>`P4-E3-M02` Proyecto integrador *Build Your Own X*<br>`P3-E3-M01` Pensamiento sistémico y análisis de rendimiento<br>`P5-E3-M01` RE `L4`: C propio, ELF, x86-64 básico, `gdb`/Ghidra y crackme autorizado aislado | Módulos clave de `E2` en `verified` (ver DAG) | Regresión y red mínima (2 capas) con forward + backward calculado a mano e igualado por tu autodiff en Python puro; atención `Q,K,V` trazada celda por celda; 1 binario C propio compilado con `-O0`/`-O2` comparado en `objdump`/Ghidra; cierre con defensa oral/escrita estilo Feynman |

> **Nota sobre flexibilidad:** `E0`–`E3` no son una cárcel cronológica. Si un tema te lleva 3 semanas en lugar de 2, o si ya dominas `P2-E1-M01`, el grafo DAG controla las dependencias reales, no el calendario.

---

## 4. Grafo de Dependencias (DAG)

```mermaid
flowchart TD
    P0E0["P0-E0-M01: Sistema de estudio, bitacora y chequeo P3/P5"]
    P1E0["P1-E0-M01: Diagnostico logico"]
    P2E0["P2-E0-M01: Diagnostico matematico"]
    P4E0["P4-E0-M01: Diagnostico zona limpia"]

    P1E1A["P1-E1-M01: Proposiciones y pruebas"]
    P1E1B["P1-E1-M02: Induccion, invariantes y FSM"]
    P2E1A["P2-E1-M01: Algebra, potencias, e^x, logs, trig y Sigma"]
    P2E1B["P2-E1-M02: Discreta, modular y cripto didactica"]
    P3E1["P3-E1-M01: Polya y depuracion cientifica"]
    P4E1["P4-E1-M01: Katas TS estricto/JS, memoria e IEEE 754"]
    P5E1["P5-E1-M01: RE L1 - HTTP, DevTools y JS"]

    P2E2A["P2-E2-M01: Vectores, matrices y Wx+b (TS/Py)"]
    P2E2B["P2-E2-M02: Derivadas, cadena y gradiente"]
    P2E2C["P2-E2-M03: Probabilidad, Bayes y estadistica"]
    P3E2["P3-E2-M01: Paradigmas y estimacion Fermi"]
    P4E2A["P4-E2-M01: Estructuras, grafos TS y event loop"]
    P4E2B["P4-E2-M02: Evaluador y mini-VM (TS estricto)"]
    P4E2C["P4-E2-M03: C minimo, punteros y gcc -S/-O0"]
    P5E2A["P5-E2-M01: RE L2 - Bytecode Python y Hermes/JSI"]
    P5E2B["P5-E2-M02: RE L3 - Formatos binarios y parsers"]

    P2E3A["P2-E3-M01: Regresion DS, MLP y backprop a mano"]
    P2E3B["P2-E3-M02: Embeddings y self-attention"]
    P4E3A["P4-E3-M01: Autodiff escalar (Python puro)"]
    P4E3B["P4-E3-M02: Proyecto integrador Build Your Own X"]
    P3E3["P3-E3-M01: Sistemas y analisis de rendimiento"]
    P5E3["P5-E3-M01: RE L4 - ELF, x86-64, gdb y Ghidra"]

    P0E0 --> P1E0
    P0E0 --> P2E0
    P0E0 --> P4E0

    P1E0 --> P1E1A
    P1E1A --> P1E1B
    P2E0 --> P2E1A
    P2E1A --> P2E1B
    P1E1A --> P2E1B
    P4E0 --> P3E1
    P4E0 --> P4E1
    P4E1 --> P5E1

    P2E1A --> P2E2A
    P2E1A --> P2E2B
    P2E1B --> P2E2C
    P2E1A --> P2E2C
    P1E1B --> P4E2A
    P4E1 --> P4E2A
    P4E2A --> P3E2
    P3E1 --> P3E2
    P1E1B --> P4E2B
    P4E1 --> P4E2B
    P4E1 --> P4E2C
    P4E2B --> P5E2A
    P5E1 --> P5E2A
    P4E1 --> P5E2B

    P2E2A --> P2E3A
    P2E2B --> P2E3A
    P2E2C --> P2E3A
    P2E2C --> P2E3B
    P2E3A --> P2E3B
    P2E2A --> P2E3B
    P2E3A --> P4E3A
    P4E2A --> P4E3A
    P4E2B --> P4E3A
    P4E2A --> P4E3B
    P5E2B -.->|"condicional (binarios)"| P4E3B
    P3E2 --> P3E3
    P5E2A --> P3E3
    P4E2C --> P5E3
    P5E2B --> P5E3
    P5E2A --> P5E3
```

> **Nota sobre aristas explícitas:** las 3 aristas transitivas (`P2E1A → P2E2C`, `P2E2A → P2E3B`, `P2E2C → P2E3B`) se mantienen explícitas intencionalmente para reflejar las dependencias conceptuales directas en `prerequisites` de `curriculum.yaml`.

---

## 5. Fusión Pedagógica: *AI by Hand* (`RES-001`) + Sistema Einstickman (`RES-003`)

El sistema combina **dos métodos complementarios** para que nunca estudies matemáticas ni fundamentos como un autómata que memoriza fórmulas:

### 5.1 Los 5 Momentos Obligatorios (inspirados en Einstickman, `RES-003`)

Antes de sumergirse en cualquier fórmula o algoritmo nuevo, todo módulo conceptual responde a 5 momentos:

1. **Contexto histórico y problema real:** ¿qué necesidad humana o técnica motivó esta herramienta? (antes de mostrar símbolos).
2. **Intuición visual / geométrica primero:** comprender qué *hace* el concepto sobre un dibujo o transformación antes del formalismo algebraico.
3. **Progresión inteligente (prohibidos los "ejercicios tipo" repetitivos):** ir desde el caso trivial (`2×2`, 2 nodos, 4 bytes) hasta una aplicación real en ordenador.
4. **Contraejemplos y ruptura de hipótesis:** responder siempre *"¿qué pasa si quito esta condición o le paso un caso degenerado?"* para entender los límites lógicos del teorema o algoritmo.
5. **Conexión entre ramas y evaluación cualitativa:** conectar el concepto con otros pilares (p. ej. matrices ↔ transformaciones 2D RN ↔ capas lineales DS) y defender el razonamiento en *Modo Revisor Adversarial*, en lugar de exámenes cronometrados.

> **Mapeo en `curriculum.yaml` (`02 § 3.1`):** los momentos **1, 2 y 4** viven en `pedagogical_framing` (`historical_motivation`, `visual_intuition`, `counterexample_prompt`), el momento **3** en la secuencia `stages.by_hand → stages.from_scratch`, y el momento **5** en `stages.synthesis`.

### 5.2 Los 4 Principios Operativos de *AI by Hand* (`RES-001`)

El valor real del enfoque de Prof. Tom Yeh (hojas de cálculo y workflows interactivos como *Neural X'Mas Tree*) **no** está en pagar por una interfaz bonita, sino en **cuatro principios pedagógicos** que replicamos gratis y en orden estricto:

| Principio de *AI by Hand* | Cómo lo aplicamos gratis en **Autodidacta** | Módulos donde vive |
| :--- | :--- | :--- |
| **1. Dimensiones minúsculas** (nunca `1024×768`, siempre `2×2` o `3×3`) | Todo concepto nuevo empieza en una rejilla pequeña donde puedes multiplicar y sumar mentalmente cada entrada | `P2-E2-M01`, `P2-E2-M02`, `P2-E3-M01`, `P2-E3-M02` |
| **2. Orden estrictamente *bottom-up*** | En lugar de saltar de un diagrama viral de *Transformer* a una arquitectura de árbol neuronal, seguimos una cadena sin saltos: `producto punto → capa lineal (Wx+b) → gradiente básico (E2) → activación/pérdida/backprop/MLP (E3) → embeddings/atención` | `P2-E2-M01` → `P2-E2-M02` → `P2-E3-M01` → `P2-E3-M02` |
| **3. Flujo reactivo celda por celda** | En `Fase 1` usamos plantillas tabulares (Markdown + CSV / hoja de cálculo local o notebook limpio) donde cambiar un peso recalcula cada paso intermedio visible. En `Fase 2` lo llevamos a un visualizador web interactivo local | `P2-E2-M01`..`P2-E3-M02` (y UI en `Fase 2`) |
| **4. Cero separación entre diagrama y ejecución** | Cada rejilla hecha a mano en `by_hand` se valida inmediatamente en `from_scratch` (TypeScript estricto y/o Python DS puro sin `numpy`/`torch`) comparando tus números manuales con la salida del script hasta `1e-6` de tolerancia | `P2-E2-M01`, `P2-E2-M02`, `P2-E3-M01`, `P2-E3-M02`, `P4-E3-M01` |

---

## 6. Cadencia Semanal Configurable (3 Modos)

Para evitar la dispersión entre demasiados pilares a la vez, se trabaja en **ciclos semanales intercalados** con **`active_wip_limit: 2`** módulos principales en `in_progress` (sin importar el pilar; ej. uno conceptual `P1`/`P2` y uno práctico `P4`/`P3` o `P5`), más **1 espacio separado** exclusivo para repaso espaciado o triaje de recursos (`resources/inbox/`).

| Modo (`pace_mode`) | Presupuesto semanal | Distribución sugerida | Cuándo usarlo |
| :--- | :--- | :--- | :--- |
| **Piso Mínimo Anti-Abandono** (`minimum`) | **3.5–5.2 h/sem** (7 bloques de 30–45 min) | 3 días `P2`/`P1` (`by_hand`), 2 días `P4`/`P3` (`from_scratch`), 1 día `P5` o triaje de ingesta, 1 día `synthesis` / repaso espaciado (30 min) | Semanas pesadas de trabajo/estudio; **prohibido bajar a cero** antes de pasar a este modo |
| **Estándar (Recomendado)** (`standard`) | **6.5–8 h/sem** (5 bloques de 70–90 min + 2 repasos de 20 min ≈ 6.5–8.2 h) | 2 bloques `P2`/`P1`, 2 bloques `P4`/`P3`, 1 bloque `P5`, 2 micro-sesiones `P0` (`synthesis` y repaso espaciado) | Ritmo sostenible por defecto (las semanas de referencia de la tabla `E0`–`E3` usan este modo) |
| **Profundo** (`deep`) | **9.2–12 h/sem** (5–6 bloques de 110–120 min ≈ 9.2–12 h) | Igual mezcla base + 1 proyecto integrador (`Build Your Own X` / RE `L3`–`L4`) + 1 sesión de revisión adversarial con IA | Vacaciones o sprints enfocados con alta energía |

**Regla de foco (`active_wip_limit: 2`):** no tener simultáneamente más de **2 módulos principales** en estado `in_progress`. Si un tercero pide entrar (por ejemplo, abrir `P5`), primero se pasa uno activo a `verified` o se cambia a `paused` (conservando sus `stages_completed`).
