# Autodidacta — Plan Maestro del Sistema "By Hand / Sin Cajas Negras"

> **Estado actual:** `Fase 1` — Semilla Operativa + Primer Corte Vertical (**ACTIVA**).
> **Integraciones activas:** **Graphify** (`graphify-out/`, `.graphifyignore`) para mapa de conocimiento del proyecto, y las skills UI/UX **`unslop-anything`** (`erkamyaman/unslop-anything`, MIT) y **`unslop`** (`heydamir/unslop`, Damir Sokolovsky, CC-BY-4.0) en `.agents/skills/` listas bajo demanda para `Fase 2` / React Native.

## 1. Visión y Diagnóstico del Problema

**Autodidacta** es el diseño de un sistema personal de aprendizaje progresivo y co-creado con IA para programadores que **ya saben programar**, pero quieren cerrar la brecha entre "hacer que las cosas funcionen con librerías/frameworks" y **comprender profundamente por qué funcionan**.

El proyecto nace de cuatro tensiones reales:

1. **Síndrome del impostor persistente:** sentir que dependes de autocompletado, tutoriales o frameworks sin dominar los cimientos que sostienen tu trabajo.
2. **Práctica fragmentada:** saltar sin hilo conductor entre React Native / JavaScript–TypeScript y Python / Data Science, acumulando nociones aisladas en lugar de modelos mentales transferibles.
3. **Falta de orden en recursos gratuitos de alta calidad:** existen ideas excelentes dispersas, pero sin un currículo secuencial claro ni un método anti-memorización.
4. **Habilidades "invisibles" que nadie enseña en un curso de framework:** capacidad de aprendizaje, matemática aplicada, lógica formal, razonamiento riguroso, programación a mano e ingeniería inversa para entender aplicaciones por dentro.

### Las 3 Inspiraciones Semilla del Proyecto

| ID | Fuente | Qué tomamos (y qué dejamos fuera) |
| :--- | :--- | :--- |
| `RES-001` | **AI by Hand** (Prof. Tom Yeh, `byhand.ai` / `pro.byhand.ai/workflow/xmas-tree`) | Enfoque *sin cajas negras*, dimensiones minúsculas (`2×2`/`3×3`), flujo reactivo celda por celda y progresión *bottom-up* (no copiamos material pago) |
| `RES-002` | **IndustriaHacker** — [Israel forma hackers desde los 15 años...](https://www.youtube.com/watch?v=SWZrWi2OiWE&t=231s) | Rigor analítico temprano: lógica abstracta, matemática/criptografía didáctica, capacidad de aprender sistemas complejos e ingeniería inversa para entender cómo funciona el software por dentro (**solo** alcance ético/defensivo) |
| `RES-003` | **Einstickman** — [Así DEBERÍAN Enseñarte MATEMÁTICAS (y Nadie lo Hace)](https://www.youtube.com/watch?v=1WTzR3hHZxA) | Sistema de 5 momentos: contexto histórico/problema real, intuición visual antes que formalismo, progresión desde lo trivial al ordenador, contraejemplos (*"¿qué pasa si quito esta hipótesis?"*) y evaluación cualitativa (adiós a memorizar "ejercicios tipo") |

## 2. Principios de Diseño

1. **Sin cajas negras:** si usas una abstracción (un tensor, una capa lineal, un bundler, un runtime), en algún punto del camino la abres, la calculas a mano o la implementas en versión mínima.
2. **A mano antes que framework:** dimensiones minúsculas (matrices `2×2` o `3×3`, expresiones cortas, paquetes pequeños) calculadas en papel o tabla antes de escribir una línea de código.
3. **Evidencia verificable sobre sensación:** el síndrome del impostor no se combate con motivación, sino con un registro objetivo de problemas resueltos sin ayuda, pruebas que pasan y explicaciones propias defendidas.
4. **Hábito antes que plataforma:** primero se valida la rutina real de estudio con archivos simples (`Markdown + YAML + scripts de prueba`) durante 3–4 semanas (`Fase 1`). Solo después se construye una interfaz interactiva local (`Fase 2`).
5. **Co-creación progresiva y acotada:** el sistema no se diseña como un monolito terminado desde el día uno; se alimenta gradualmente con recursos externos (videos, artículos, papers, retos) siguiendo un protocolo estricto de ingesta que evita el "cementerio de bookmarks".

## 3. Convenciones Canónicas del Proyecto

Estas convenciones son idénticas en todos los documentos del plan y rigen el repositorio en `Fase 1`.

### 3.1 Pilares de Aprendizaje (`P0`–`P5`)

| Código | Pilar | Enfoque central |
| :--- | :--- | :--- |
| `P0` | Capacidad de Aprendizaje | Meta-aprendizaje, recuperación activa, repaso espaciado y consistencia |
| `P1` | Lógica y Pensamiento Formal | Lógica proposicional y predicados, demostraciones, inducción, invariantes, máquinas de estados |
| `P2` | Matemática "By Hand" | Bases sin ego, discreta, álgebra lineal, cálculo/regla de la cadena, probabilidad y puente *AI by Hand* |
| `P3` | Razonamiento y Resolución de Problemas | Descomposición tipo Pólya, depuración científica, paradigmas algorítmicos, estimación Fermi, sistemas |
| `P4` | Programación a Mano y Fundamentos | Katas sin autocompletado ni generación IA en **TypeScript estricto (base JS)** + track especializado **Python (Data Science / `dis`)**, memoria/ejecución, estructuras/algoritmos, *Build Your Own X* |
| `P5` | Ingeniería Inversa Ética | Inspección progresiva por capas (`L1` Web/JS → `L2` Bytecode/Hermes/JSI → `L3` Formatos/Protocolos → `L4` Binarios propios/ELF/x86-64) |

### 3.2 Etapas del Currículo (`E0`–`E3`) vs. Fases del Sistema (`Fase 0`–`Fase 3`)

Para no confundir el avance del **estudiante** con la madurez técnica de la **herramienta**, ambos ejes usan nomenclatura separada:

- **Etapas del Currículo (`E0`–`E3`):**
  - `E0` — Diagnóstico Sin Ego y Arranque de Hábito (Semanas 1–2)
  - `E1` — Cimientos Sólidos y Desbloqueo Matemático-Lógico (Semanas 3–10)
  - `E2` — Construcción desde Cero e Inspección Interna (Semanas 11–26)
  - `E3` — Síntesis Profesional: "AI By Hand", Sistemas y RE de Binarios (Semanas 27–40+)
- **Fases de Construcción del Sistema (`Fase 0`–`Fase 3`):**
  - `Fase 0` — Planificación y Validación (Completada)
  - `Fase 1` — Semilla Operativa + Primer Corte Vertical (*Content-as-Code*, **ACTUAL**)
  - `Fase 2` — Laboratorio Interactivo Local "By Hand"
  - `Fase 3` — Ingesta Asistida y Sandboxes de RE

### 3.3 Identificadores, Ciclo de Módulo y Estados

- **ID de módulo:** patrón `P[0-5]-E[0-3]-M[0-9]{2}` (ej. `P2-E2-M01`).
- **ID de recurso:** patrón `RES-[0-9]{3}` (ej. `RES-001`; no se reutilizan IDs archivados).
- **ID de evidencia:** patrón `EV-[0-9]{3}` (ej. `EV-001`).
- **Ciclo de 4 etapas por módulo (claves exactas):** `by_hand`, `from_scratch`, `under_the_hood`, `synthesis`.
- **Estados de módulo (`progress.yaml`):** `locked` | `available` | `in_progress` | `paused` | `verified` | `mastered`.
- **Estados de recurso (`resource.yaml`):** `inbox` | `triaged` | `integrated` | `completed` | `archived`.
- **Tipos de recurso (`resource.yaml`):** `video` | `article` | `paper` | `interactive` | `book_chapter` | `exercise` | `tool`.

## 4. Mapa de Documentación de Planificación

| Documento | Qué define |
| :--- | :--- |
| [plan/01_RUTA_DE_APRENDIZAJE.md](plan/01_RUTA_DE_APRENDIZAJE.md) | Perfil de entrada, los 6 pilares (`P0`–`P5`), etapas `E0`–`E3`, grafo DAG, fusión pedagógica *AI by Hand* + Einstickman (`RES-001` + `RES-003`), criptografía/RE (`RES-002`) y cadencia semanal |
| [plan/02_ARQUITECTURA_DEL_SISTEMA.md](plan/02_ARQUITECTURA_DEL_SISTEMA.md) | Enfoque *Content-as-Code*, árbol futuro conceptual, contratos YAML (`curriculum`, `resource`, `progress`, `evidence_log`), motor Fase 2 y ADRs (`ADR-01`–`ADR-08`) |
| [plan/03_METODOLOGIA_Y_CO_CREACION.md](plan/03_METODOLOGIA_Y_CO_CREACION.md) | Encuadre Einstickman + ciclo de 4 etapas con sesión trabajada en TS/Python (`P2-E2-M01`), protocolo de ingesta, 3 modos de colaboración con IA, protocolo anti-impostor y marco ético de RE |
| [plan/04_HOJA_DE_RUTA_Y_PRIMER_CORTE.md](plan/04_HOJA_DE_RUTA_Y_PRIMER_CORTE.md) | Plan por fases (`Fase 0`–`Fase 3`) con compuertas de salida, especificación del Primer Corte Vertical, matriz de riesgos y decisiones abiertas |
| [plan/05_TUTOR_IA_Y_MEMORIA_GITHUB.md](plan/05_TUTOR_IA_Y_MEMORIA_GITHUB.md) | Evaluación técnica de suscripción Gemini vs. API Key, memoria auto-alimentada en GitHub (`memory/STUDENT_STATE.md`), Tutor anti-spoilers de 4 niveles y privacidad del repo |

## 5. Estado Actual del Proyecto

| Componente | Estado | Detalle |
| :--- | :--- | :--- |
| Documentación de planificación (`Fase 0`) | Completado | 6 archivos Markdown en `README.md` y `plan/01..05.md` |
| Configuración base (`package.json`, `tsconfig.json`, Git) | Activo (`Fase 1`) | TS estricto (`strict: true`, `noUncheckedIndexedAccess: true`), `node --test`, `unittest`, `validate_system.py` |
| Reglas de Tutor IA (`GEMINI.md`, `.agents/`) y memoria viva | Activo (`Fase 1`) | `tutor-socratico.md` (`always_on`), `sesion-estudio/SKILL.md`, `memory/STUDENT_STATE.md` |
| Grafo de conocimiento (`Graphify`) | Activo (`Fase 1`) | `graphify-out/` local (`graph.json`, `GRAPH_REPORT.md`, `graph.html`; ignorado en Git para mantener limpio el repo público) |
| Skills UI/UX (`unslop-anything` + `unslop`) | Instaladas (`.agents/skills/`) | Listas bajo demanda para `lab-ui/` (`Fase 2`) y proyectos React Native |
| Primer Corte Vertical (`E0` + `P2-E2-M01` + `RES-001`–`003`) | Activo (`Fase 1`) | `curriculum/`, `progress/`, `resources/`, `practice/` (solo stubs + tests, cero spoilers) |
| Interfaz web local "By Hand" (`lab-ui/`) | Activo (MVP adelantado) | Vite + React + TS leyendo los YAML en vivo (`npm run lab`), diseñado con `unslop` + `unslop-anything` |
| Entornos aislados Docker para RE | No creado (intencional) | Planificado para `Fase 3` |

## 6. Siguiente Paso y Preferencias Editables

**Ya activo en `Fase 1` (con defaults editables en `progress/progress.yaml`):**
- `pace_mode: "standard"` (6.5–8 h/sem), formato `by_hand` combinado (papel + tabla/script), **Camino 1** (`antigravity_subscription`) y los **2 videos inspiracionales** (`RES-002`, `RES-003`) + **TypeScript estricto (base JS) + Python DS**.
- Puedes empezar hoy mismo con `P0-E0-M01` (`curriculum/modules/P0-E0-M01_sistema_estudio/module.md`) o diciéndome *"arranquemos sesión"*.
- Las 4 preferencias iniciales siguen documentadas en [plan/04_HOJA_DE_RUTA_Y_PRIMER_CORTE.md](plan/04_HOJA_DE_RUTA_Y_PRIMER_CORTE.md#5-decisiones-cerradas-y-abiertas-para-el-usuario) por si deseas ajustarlas.
