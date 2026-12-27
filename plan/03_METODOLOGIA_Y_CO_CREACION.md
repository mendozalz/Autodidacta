# 03 — Metodología de Estudio y Co-Creación con IA

Un buen plan curricular falla si el día a día se convierte en consumo pasivo de videos o en copiar código de la IA. Este documento define **cómo se trabaja cada módulo**, **cómo entran nuevos recursos sin desbordar el sistema**, **qué papel cumple la IA** y **cuáles son los límites éticos de ingeniería inversa**.

---

## 1. Encuadre Einstickman + Ciclo de 4 Etapas por Módulo

Antes de entrar al ciclo operativo, **todo módulo conceptual abre en `module.md` con el encuadre pedagógico inspirado en `RES-003` (Einstickman):** *(a)* **motivación histórica / problema real** (por qué nació la herramienta), *(b)* **intuición visual o geométrica** (antes de cualquier fórmula), y prepara al menos una **pregunta de contraejemplo / ruptura de hipótesis** (*"¿qué pasa si quito esta condición?"*) para `by_hand` y `synthesis` (con progresión de lo trivial al ordenador en `by_hand → from_scratch` y evaluación cualitativa en `synthesis`).

Con ese contexto claro, todo módulo de `P1` a `P5` atraviesa 4 etapas con claves canónicas exactas (y el módulo meta `P0-E0-M01` las adapta sin dejarlas vacías: `by_hand` = mapa de metas y disponibilidad en papel; `from_scratch` = configurar bitácora y completar el chequeo base `P3`/`P5`; `under_the_hood` = contrastar predicción vs. realidad de tu hábito de estudio; `synthesis` = primer resumen Feynman y autopsia inicial):

| Etapa (clave YAML) | Qué se hace | Regla anti-atajo | Evidencia esperada |
| :--- | :--- | :--- | :--- |
| **1. `by_hand`** (A Mano) | Resolver instancias minúsculas en papel, pizarra o tabla paso a paso (`2×2`, 3 nodos, 4 bytes, 3 estados) | Prohibido abrir el IDE o pedirle a la IA la fórmula despejada antes de intentar | Foto/transcripción limpia en `by_hand.md` o tabla con pasos intermedios |
| **2. `from_scratch`** (Desde Cero) | Implementar el concepto sin librerías de caja negra (sin `numpy`/`torch`/`eval()`/`lodash`) y con tests propios | Autocompletado de IA **desactivado** (*zona limpia*) | Código + tests pasando + registro de casos borde en `evidence_log.yaml` |
| **3. `under_the_hood`** (Bajo el Capó) | Inspeccionar qué ocurre realmente en memoria, bytecode, red, formato binario o rendimiento real | Formular primero una predicción ("creo que veré X") antes de correr la herramienta | Nota técnica comparando predicción vs. observación real |
| **4. `synthesis`** (Síntesis Feynman) | Explicar el concepto en 1 página/audio como si lo enseñaras sin mirar notas, programar repaso espaciado y cerrar calibración | Debe incluir 1 fallo propio o malentendido corregido y someterse a preguntas adversariales | `synthesis.md` + actualización de `progress.yaml` (`confidence_after`, `next_review_at`) |

### Sesión Representativa Trabajada: `P2-E2-M01` (Capa Lineal Mínima `y = Wx + b`)

> Nota: `P2-E2-M01` estima **`6 h` en total** (`curriculum.yaml`). Lo siguiente ilustra **una sesión representativa de ~2–2.5 h** que recorre las 4 etapas sobre un sub-objetivo concreto (`Wx + b`).

1. **`by_hand` (25–35 min):**
   - Entrada: vector `x = [2, -1]`, matriz de pesos `W = [[1, 3], [-2, 4]]`, sesgo `b = [0, 1]`.
   - Cálculo manual en rejilla:
     - Fila 0: `1·2 + 3·(-1) + 0 = 2 - 3 + 0 = -1`.
     - Fila 1: `(-2)·2 + 4·(-1) + 1 = -4 - 4 + 1 = -7`.
   - Perturbación *AI by Hand* (`RES-001`): ¿qué pasa con `y` si cambias `W[0][1]` de `3` a `5`? Predices sin recalcular todo: `y[0]` baja `2` (porque `x[1] = -1`), de `-1` a `-3`.
2. **`from_scratch` (35–45 min, TypeScript estricto `strict: true`, sin `any` ni IA generadora):**
   - Escribes en TypeScript estricto `dot(u, v)`, `matvec(W, x)`, `matmul(A, B)` y `linearLayer(W, x, b)` validando dimensiones (lanzar `RangeError` si hay discrepancia).
   - Validación real: ejecutas `tsc --noEmit` (con `strict: true`, porque el *type stripping* nativo de Node no valida tipos ni `any`) y `node --test` (TS directo en Node ≥23.6 / `--experimental-strip-types` en Node 22.6+, o JS `.mjs`/`vitest`) cubriendo el caso manual (`[-1, -7]`), el perturbado (`[-3, -7]`), matriz vacía y dimensiones inválidas. Registras tu entrada `EV-###` de `from_scratch` (por ejemplo, `EV-001` en el esquema de `02 § 3.4`).
   - Track Python DS (10 min): replicar la verificación numérica en Python puro (sin `numpy`, usando `snake_case`, p. ej. `linear_layer` equivalente a `linearLayer`) y correr `unittest` (compatible con `pytest`) confirmando paridad dentro de `1e-6`.
3. **`under_the_hood` (25–30 min):**
   - Predicción: ¿un `number[][]` en JS/TS o una lista de listas en Python ocupan memoria contigua como un buffer plano?
   - Experimento real: comparar un array anidado `number[][]` contra `Float64Array` plano (acceso por índice `row * cols + col`) en JS/TS, y además inspeccionar en Python `sys.getsizeof`, `id()` de cada fila y `python3 -m dis` sobre `dot()` (viendo `BINARY_OP` en Python ≥3.11 y overhead de iterador). Anotar por qué la memoria contigua tipada acelera el cálculo en Data Science y motores numéricos.
4. **`synthesis` (20–30 min):**
   - Escribes 120–200 palabras explicando `Wx + b` como el producto punto de cada fila de `W` con `x` (proyección escalar de `x` sobre la fila `w_i`, escalada por `||w_i||`), seguido de un desplazamiento por el sesgo `b` (sin copiar definiciones), **y resuelves el contraejemplo de `pedagogical_framing`** (ej.: ¿por qué `AB ≠ BA` y qué rompe una dimensión `2×3` con vector de longitud `2`?).
   - La IA en *Modo Revisor Adversarial* te hace 3 preguntas trampa (p. ej., *"¿qué pasa si `x` tiene dimensión 3 y `W` es `2×2`?"*, *"¿por qué `W` se guarda en row-major y cómo afecta la localidad de caché?"*).
   - Registras la entrada `EV-###` de cierre (`stage: synthesis`, `status: verified`, `ai_assistance: adversarial_review`) en `evidence_log.yaml`, actualizas `confidence_after` y programas el primer repaso espaciado a **`+1` o `+3` días** (siguiendo la progresión `1 -> 3 -> 7 -> 14 -> 30 -> 60` de `02 § 3.3`).

---

## 2. Protocolo de Ingesta Progresiva de Recursos

Para ir cargando nuevos videos, artículos, papers o repositorios **sin acumular un cementerio de enlaces**, todo recurso externo sigue esta máquina de estados:

```text
  Enlace/video nuevo
         │
         ▼
     [ inbox ]        ──► 1 archivo .md/.txt por enlace/tema (WIP máx: 5 ítems).
         │                Si hay 5, no entra uno nuevo sin triar o archivar.
         ▼
    [ triaged ]       ──► Clasificado con RES-###.yaml (triaged_at): pilar, etapa E0-E3,
         │                costo, tiempo estimado y módulo destino.
         │                (Revisión obligatoria a los 60 días; candidato a archived a los 90 días)
         ▼
   [ integrated ]     ──► Campo obligatorio `by_hand_adaptation` completo:
         │                ya tiene tarea manual + verificación concreta.
         ▼
   [ completed ]      ──► Ejecutado con al menos 1 EV-### por módulo mapeado
                          (registrado en evidence_ids y completed_at).

   (Cualquier estado puede pasar a [ archived ] con archived_reason; IDs no reutilizables.)
```

### Reglas anti-acumulación
1. **Regla 1-en-1-fuera:** si `resources/inbox/` tiene **5 ítems**, está prohibido guardar el 6.º sin procesar o archivar al menos uno.
2. **Prohibido integrar sin fricción activa:** un video o artículo nunca pasa a `integrated` como "ver / leer"; debe tener un `by_hand_adaptation` concreto (ejemplo: *"pausar en min 12, reproducir la tabla `3×3` en papel y comprobarlo en TypeScript estricto o Python DS"*).
3. **Presupuesto de consumo:** máximo **25% del tiempo semanal** en consumir contenido nuevo; al menos **75%** en `by_hand`, `from_scratch`, `under_the_hood` y `synthesis`.
4. **Revisión mensual de poda:** todo recurso en `triaged` sin usarse a los **60 días** desde `triaged_at` se revisa obligatoriamente (se agenda en un módulo activo o se descarta); a los **90 días** sin uso pasa automáticamente a candidato de `archived`. Si un archivo en `inbox/` trae varios enlaces, se separa en entradas individuales o se elige solo el enlace principal respetando el límite WIP de 5.

---

## 3. Contrato de Colaboración con la IA (3 Modos Explícitos)

Cuando trabajes con la IA dentro de este repositorio, declara **en qué modo** quieres que opere. La IA no puede saltarse las reglas del modo activo.

### Modo 1 — Arquitecto Curricular
- **Cuándo usarlo:** al crear o ajustar módulos, revisar el DAG, ingerir un recurso `RES-###` desde `inbox/` o actualizar el plan.
- **Qué SÍ hace:** propone estructura, redacta borradores de consignas/plantillas, detecta dependencias circulares o saltos de dificultad y mantiene consistencia de YAML.
- **Qué NO hace:** colocar soluciones evaluables en ningún archivo del módulo (`module.md`, `by_hand.md`, `practice/`, etc.) ni añadir 10 temas nuevos si hay módulos `in_progress` sin cerrar.

### Modo 2 — Tutor Socrático (Modo por defecto durante estudio)
- **Cuándo usarlo:** mientras trabajas `by_hand`, `from_scratch` o `under_the_hood`, especialmente cuando estás estancado y necesitas saber **qué hacer ahora** sin ver la respuesta.
- **Memoria de arranque:** al iniciar sesión (vía **Camino 1** en Antigravity), la IA lee `memory/STUDENT_STATE.md` para conocer tu módulo activo, errores recurrentes y repasos vencidos.
- **Protocolo anti-spoilers de 4 niveles** (especificación completa en [plan/05_TUTOR_IA_Y_MEMORIA_GITHUB.md](05_TUTOR_IA_Y_MEMORIA_GITHUB.md#32-protocolo-de-desbloqueo-en-4-niveles)):
  - *Compuerta previa:* 3 líneas de intento (qué probaste, hipótesis, dónde falló).
  - *Nivel 0 (Clasificación):* tipo de bloqueo (intuición, notación, lógica/tipos TS o bug).
  - *Nivel 1 (Micro-acción de 5 min):* acción ejecutable concreta sin revelar la solución.
  - *Nivel 2 (Contraejemplo Einstickman):* caso mínimo que rompe la hipótesis errónea.
  - *Nivel 3 (Desbloqueo puntual):* solo el eslabón bloqueado tras 20–30 min documentados.
- **Prohibición estricta:** **prohibido entregar la solución completa o código listo para copiar antes de que el estudiante presente un intento real y explícito** (o declare explícitamente que agotó su intento tras 20–30 min de bloqueo y pida una solución comentada; en ese caso, la evidencia se registra con `ai_assistance: "guided_solution"` y **no** cierra `from_scratch` como `verified` hasta existir una reimplementación posterior con `ai_assistance: "none"`).

### Modo 3 — Revisor Adversarial
- **Cuándo usarlo:** al cerrar `by_hand`, `from_scratch`, `under_the_hood` o `synthesis`.
- **Qué SÍ hace:** revisa tus derivaciones matemáticas, demostraciones lógicas, código y reportes de RE **buscando errores, casos borde, suposiciones ocultas, fugas de complejidad o explicaciones vagas**.
- **Regla de tono:** directo, técnico y sin halagos vacíos. Cada observación debe señalar qué falla, por qué importa y qué prueba concreta debería pasar la versión corregida.

---

## 4. Protocolo Anti-Impostor y Sostenibilidad

1. **Zonas limpias obligatorias:** al menos 2 sesiones por semana (o todo `from_scratch`) se ejecutan con autocompletado de IA desactivado y sin buscar la solución durante los primeros 20 minutos. Esto reconstruye confianza real en tu propia mente.
2. **Bitácora de evidencia objetiva:** cuando aparezca el pensamiento *"no sé suficiente"*, no se responde con afirmaciones positivas, sino abriendo `evidence_log.yaml` y leyendo hechos fechados y verificables.
3. **Calibración de confianza (`confidence_before` vs. `confidence_after`):** mide la brecha entre cómo te sentías antes de empezar y tu capacidad real después de verificar.
4. **Autopsia de errores sin culpa (máx. 5 min):** cuando algo sale mal, se registran 3 líneas: *(a)* qué suponía, *(b)* qué ocurrió realmente, *(c)* qué regla o test evita repetirlo.
5. **Protocolo de reinicio rápido tras semanas perdidas:** si fallas 1–3 semanas, **no** intentes "recuperar todo" ni te sientas obligado a rediseñar el curso. Vuelve en **Piso Mínimo Anti-Abandono** (30 min/día):
   - Día 1: abrir `evidence_log.yaml` y leer los últimos 3 logros.
   - Día 2: hacer **1** ejercicio pequeño ya conocido (calentamiento de confianza).
   - Día 3: retomar el único módulo prioritario en `in_progress` desde la etapa pendiente.

---

## 5. Marco Ético y Legal para Ingeniería Inversa (`P5`)

La ingeniería inversa se usa aquí exclusivamente como **herramienta de comprensión técnica y depuración defensiva**, nunca para eludir protecciones ni violar derechos de terceros. De `RES-002` (IndustriaHacker) adoptamos el rigor de análisis temprano y la curiosidad por entender sistemas a bajo nivel, **jamás** técnicas ofensivas contra terceros.

- **Alcance permitido:**
  1. Código y binarios **propios** que tú compilas (C, Python, JS/Hermes, apps React Native propias).
  2. Software **open-source** bajo sus licencias correspondientes.
  3. **Retos / crackmes educativos autorizados** y CTFs legales diseñados para aprender.
  4. **Tráfico de red y capturas locales** de tus propios servicios, APIs de prueba o entornos controlados.
- **Aislamiento obligatorio en `L4`:** ningún binario descargado de terceros (incluidos *crackmes* educativos autorizados) se ejecuta directamente en el sistema host; solo se analiza y ejecuta dentro de una VM o contenedor Docker aislado, sin red, sin volúmenes con datos sensibles y desde fuentes verificadas.
- **Fuera de alcance (prohibido en este proyecto):**
  - Eludir licencias, DRM, pagos, anti-cheat o controles de acceso de software propietario ajeno.
  - Inspeccionar o interceptar tráfico/cuentas sin autorización explícita.
  - Extraer secretos, credenciales o datos privados de terceros.
  - Desarrollar o adaptar malware o *exploits* ofensivos.
