# 04 — Hoja de Ruta, Primer Corte Vertical y Riesgos

Este documento conecta la planificación (`Fase 0`) con la ejecución progresiva (`Fase 1`–`Fase 3`), define exactamente qué se construirá **primero** cuando des luz verde, lista los riesgos críticos y recoge las decisiones pendientes.

---

## 1. Hoja de Ruta por Fases del Sistema (`Fase 0`–`Fase 3`)

> Recordatorio: las **Fases del Sistema** (`Fase 0`–`Fase 3`) miden la madurez de la *herramienta*. El avance del *estudiante* se mide con las **Etapas del Currículo** (`E0`–`E3`) en [plan/01_RUTA_DE_APRENDIZAJE.md](01_RUTA_DE_APRENDIZAJE.md#3-secuencia-ordenada-por-etapas-e0e3).

| Fase del Sistema | Qué incluye | Qué NO incluye aún | Compuerta de salida (*Exit Gate*) para pasar a la siguiente fase |
| :--- | :--- | :--- | :--- |
| **`Fase 0` — Planificación y Validación (COMPLETADA)** | 6 documentos Markdown en `README.md` y `plan/01..05.md` revisados por agente adversarial | Cero código, cero lecciones, cero `.agents/`, cero UI | Completada al iniciar `Fase 1` con defaults editables en `progress/progress.yaml` |
| **`Fase 1` — Semilla Operativa + Primer Corte Vertical (ACTUAL)** | Estructura *Content-as-Code*, `package.json`/`tsconfig.json`, `scripts/validate_system.py`, **Graphify** (`graphify-out/`), skills UI/UX (`unslop-anything`, `unslop`), Tutor (`GEMINI.md`, `.agents/`), memoria (`memory/STUDENT_STATE.md`), `RES-001`–`RES-003`, diagnóstico `E0`, módulo **`P1-E1-M01`**, piloto `P2-E2-M01` y **MVP visual adelantado `lab-ui/`** | Docker, GitHub Actions, redacción adelantada de los 26 módulos | **3–4 semanas reales de uso**, **`E0` completada (`P0-E0-M01` + 3 diagnósticos registrados)**, **al menos 1 módulo piloto completo (4 etapas en `true` y evidencias `verified`)**, **3 recursos externos** pasados por el flujo `inbox → triaged → integrated` y **≥ 6 entradas** `verified` en `evidence_log.yaml` |
| **`Fase 2` — Laboratorio Interactivo Local "By Hand" + Automatización GitHub** | App web local `lab-ui/` (Vite + React + TS) leyendo los mismos YAML/MD de `Fase 1`: visualizador DAG, rejillas interactivas `2×2`/`3×3`, cola de repaso espaciado y GitHub Actions gratuitas (CI YAML/DAG, regeneración de `memory/STUDENT_STATE.md`, Issue semanal y captura móvil `inbox`) | Backend, cuentas de usuario, chat IA de pago embebido, Docker | Uso real del laboratorio durante **≥ 4 semanas** completando módulos de `E2` (álgebra lineal, cálculo, `from_scratch` en TS y RE `L2`) |
| **`Fase 3` — Ingesta Asistida y Sandboxes de RE** | CLI ligera para validar esquemas YAML y mover recursos de `inbox/` a `catalog/`, entornos Docker aislados para RE `L3`/`L4` (C/ELF/x86-64/Ghidra) y analítica longitudinal de dominio | Automatización que sustituya el razonamiento manual o el ciclo de 4 etapas | Mantenimiento continuo mientras se avanza en `E3` y se suman proyectos *Build Your Own X* |

---

## 2. Especificación del Primer Corte Vertical (Vertical Slice #1 — `Fase 1`)

En `Fase 1` **no** creamos los 26 módulos del currículo de golpe. Construimos el mínimo corte vertical completo capaz de probar todo el sistema de punta a punta en tu primera semana real:

| Archivo mínimo a crear en `Fase 1` | Propósito | Qué valida |
| :--- | :--- | :--- |
| `GEMINI.md` + `.agents/rules/tutor-socratico.md` + `.agents/skills/sesion-estudio/SKILL.md` + `memory/STUDENT_STATE.md` | Contrato del Tutor Socrático anti-spoilers (4 niveles), flujo de inicio/cierre de sesión y semilla de memoria compacta para Antigravity (**Camino 1**) | Tutoría sin spoilers sobre tu suscripción actual de Gemini + repo privado GitHub |
| `curriculum/curriculum.yaml` | Manifiesto inicial con `P0`–`P5`, `E0`–`E3`, los módulos de `E0` y el módulo piloto completo (incluyendo `pedagogical_framing`) | Contrato del esquema y DAG sin errores |
| `progress/progress.yaml` | Estado inicial con `pace_mode` elegido, `primary_language: "typescript"`, `data_science_language: "python"` y `active_wip_limit: 2` | Seguimiento de etapas y repaso espaciado |
| `progress/evidence_log.yaml` | Bitácora vacía con 1 ejemplo comentado | Flujo anti-impostor listo desde el día 1 |
| `resources/inbox/` + `resources/catalog/RES-001.yaml`, `RES-002.yaml`, `RES-003.yaml` | Fichas semilla de `byhand.ai`, IndustriaHacker (`SWZrWi2OiWE&t=231s`) y Einstickman (`1WTzR3hHZxA`) | Flujo `inbox → triaged → integrated` desde el arranque |
| `curriculum/modules/P0-E0-M01_sistema_estudio/` + `progress/assessments/` | Guía rápida de meta-aprendizaje + **diagnóstico corto sin ego `E0`** (`P1` lógica, `P2` mate básica, `P4` zona limpia TS/JS + chequeo rápido `P3`/`P5`) | Punto de partida realista antes de abrir `E1` |
| `curriculum/modules/P2-E2-M01_vectores_matrices/` (piloto) *(o un módulo `E1` si el diagnóstico `E0` detecta lagunas previas en álgebra o TS básico en `P4-E0-M01`)* | **1 módulo completo** con encuadre Einstickman y las 4 etapas (`by_hand.md`, `module.md`, `under_the_hood.md`, `synthesis.md`) | Prueba que el ciclo de 4 etapas funciona en tu ritmo real |
| `practice/typescript/<ID>/` + `practice/python_ds/<ID>/` | Ejercicios esqueleto sin solución + tests (`tsc --noEmit` con `strict: true` + `node --test` en Node ≥23.6 / `--experimental-strip-types` en 22.6+ o `.mjs`/`vitest`, y `unittest` compatible con `pytest` en track Python DS) | Ejecución real en zona limpia sin IA generadora |

> **Criterio inteligente de arranque:** aunque `P2-E2-M01` es nuestro ejemplo de referencia en el plan, el **diagnóstico `E0`** decide si tu primer módulo piloto debe ser `P2-E2-M01` (si tu álgebra básica está firme) o un módulo puente de `E1` (por ejemplo, `P2-E1-M01` álgebra/logs/sumatorias o `P1-E1-M01` lógica proposicional). Así nunca te frustras ni te aburres.

---

## 3. Matriz de Riesgos y Mitigaciones

| Riesgo | Probabilidad | Impacto | Señal temprana | Mitigación concreta |
| :--- | :--- | :--- | :--- | :--- |
| **1. Procrastinar construyendo la app en lugar de estudiar** | Alta | Alto | Empiezas a discutir UI/CSS/librerías antes de haber estudiado 3 semanas | Compuerta dura de salida de `Fase 1`: **prohibido crear `lab-ui/`** sin 3–4 semanas de hábito y ≥ 6 entradas reales en `evidence_log.yaml` |
| **2. Burnout matemático o frustración por bases oxidadas** | Alta | Alto | Evitas abrir el módulo `P2` durante 5+ días seguidos | Diagnóstico `E0` sin ego + refuerzo quirúrgico en `P2-E1-M01` + dimensiones minúsculas (`2×2`) antes de generalizar |
| **3. Síndrome del impostor por comparación o perfección** | Alta | Medio | Borras notas por "no estar perfectas" o sientes que avanzas lento | `confidence_before`/`after` + evidencia objetiva en `evidence_log.yaml` + aceptar borradores imperfectos en `synthesis` |
| **4. Dependencia encubierta de la IA** | Media | Alto | Copias soluciones tras 2 minutos de bloqueo o dejas autocompletado activo | *Zona limpia* obligatoria en `from_scratch` + prohibición explícita de soluciones completas en *Modo Tutor Socrático* |
| **5. Cementerio de bookmarks (consumo pasivo)** | Alta | Medio | `resources/inbox/` supera los 5 archivos o acumulas videos sin ejercicios | Regla 1-en-1-fuera (WIP máx. 5) + campo obligatorio `by_hand_adaptation` para pasar a `integrated` |
| **6. Salto prematuro a ensamblador / RE complejo** | Media | Medio | Abres Ghidra o crackmes difíciles sin dominar HTTP, bytecode ni hex | Progresión obligatoria `L1 → L2 → L3 → L4` y binarios propios pequeños compilados con `-O0` antes de `-O2` |
| **7. Abandono por semanas caóticas** | Alta | Alto | Pasas 10+ días sin tocar el repositorio por trabajo o estudios | **Piso Mínimo Anti-Abandono** (`minimum`: 3.5–5.2 h/sem) + protocolo de reinicio en 3 días sin culpa ni "deuda acumulada" |
| **8. Ejecución insegura de binarios en RE `L4`** | Baja | Alto | Descargas y corres un *crackme* o binario externo directo en el host | Solo binarios propios en `E2`/`E3` inicial; cualquier binario de terceros corre únicamente en VM/Docker aislado sin red ni montajes sensibles |
| **9. Forzar la suscripción consumer de Gemini por hacks o pagar API prematuramente** | Media | Medio | Buscas *wrappers*/cookies de `gemini.google.com` o facturas API para un chat web antes de estudiar | Usar **Camino 1** (Antigravity + reglas en repo privado GitHub, \$0 extra) y evaluar API/Ollama solo en `Fase 3` (ver [05_TUTOR_IA_Y_MEMORIA_GITHUB.md](05_TUTOR_IA_Y_MEMORIA_GITHUB.md)) |

---

## 4. Criterios de Éxito de los Primeros 30 Días (Tras aprobar `Fase 1`)

Al cumplir un mes real dentro de `Fase 1`, el sistema se considera validado si:

1. Completaste al menos **12 sesiones reales** (aunque varias hayan sido en *Piso Mínimo*).
2. Completaste **`E0` (`P0-E0-M01` + 3 diagnósticos registrados)** y tienes claro qué partes de `E1` necesitas y cuáles puedes saltar.
3. Cerraste **al menos 1 módulo piloto completo** con sus 4 etapas (`by_hand`, `from_scratch`, `under_the_hood`, `synthesis`) en `verified`.
4. Procesaste **≥ 3 recursos** (incluyendo `RES-001` `byhand.ai`, `RES-002` IndustriaHacker y `RES-003` Einstickman) mediante el flujo `inbox → triaged → integrated`.
5. Existen **≥ 6 entradas** `verified` en `evidence_log.yaml` con pruebas objetivas ejecutadas sin generación de IA.

---

## 5. Decisiones Cerradas y Abiertas para el Usuario

**Decisiones ya cerradas en v2:**
- ✅ **Videos inspiracionales recibidos:** `RES-002` (IndustriaHacker — `SWZrWi2OiWE&t=231s`) y `RES-003` (Einstickman — `1WTzR3hHZxA`) integrados en el plan.
- ✅ **Stack de lenguajes:** **TypeScript estricto (`strict: true`, base JavaScript)** como base principal + **Python** para el track especializado de Data Science y `dis`.

**4 preferencias iniciales editables en `progress/progress.yaml`:**

1. **Modo de ritmo inicial (`pace_mode`):** ¿arrancamos calibrado en **Piso Mínimo** (`minimum`, 3.5–5.2 h/sem), **Estándar** (`standard`, 6.5–8 h/sem) o **Profundo** (`deep`, 9.2–12 h/sem)?
2. **Autopercepción inicial en matemáticas:** del 1 al 5, ¿cómo te sientes hoy en *(a)* álgebra/funciones/logaritmos, *(b)* álgebra lineal, *(c)* derivadas/cadena y *(d)* probabilidad? (No importa si es 1; solo ajusta el punto de arranque del diagnóstico `E0`).
3. **Formato preferido para `by_hand` en `Fase 1`:** elige uno:
   - *(a)* Papel/cuaderno (y resumen rápido en `by_hand.md`) — menor fricción y máxima retención.
   - *(b)* Plantillas tabulares CSV / hoja de cálculo local (estilo `byhand.ai`).
   - *(c)* Combinado: papel para derivaciones y tabla/notebook ligero para experimentar valores reactivamente.
4. **Confirmación de Tutor IA + Memoria GitHub:** **Camino 1** (Antigravity sobre tu suscripción actual de Gemini + reglas anti-spoilers y `memory/STUDENT_STATE.md`) alojado en el repositorio **público** `mendozalz/Autodidacta` en GitHub (\$0 API extra), detallado en [plan/05_TUTOR_IA_Y_MEMORIA_GITHUB.md](05_TUTOR_IA_Y_MEMORIA_GITHUB.md).
