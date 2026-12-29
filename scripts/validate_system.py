#!/usr/bin/env python3
"""Validador estructural del sistema Autodidacta (Fase 1).

Verifica:
- Esquemas YAML, patrones de ID y enumeraciones canónicas.
- DAG de curriculum.yaml (26 módulos, 0 ciclos, 0 prerequisitos colgantes).
- Consistencia bidireccional entre curriculum.yaml y resources/catalog/.
- Reglas de transición en progress.yaml (WIP, waived_via_e0, verified/mastered,
  feynman_defense_evidence_id y regla anti-impostor guided_solution).
- Integridad de evidence_log.yaml (confidence 1..5, error_category, artifact_path).
- Límite WIP <= 5 en resources/inbox/, tamaño de memory/STUDENT_STATE.md (< 150 líneas)
  y presencia de reglas/skills clave.
"""

from __future__ import annotations

import pathlib
import re
from urllib.parse import urlparse
import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent

MODULE_ID_RE = re.compile(r"^P[0-5]-E[0-3]-M[0-9]{2}$")
RES_ID_RE = re.compile(r"^RES-[0-9]{3}$")
EV_ID_RE = re.compile(r"^EV-[0-9]{3}$")

VALID_PILLARS = {"P0", "P1", "P2", "P3", "P4", "P5"}
VALID_STAGES = {"E0", "E1", "E2", "E3"}
VALID_STAGE_KEYS = {"by_hand", "from_scratch", "under_the_hood", "synthesis"}
VALID_MODULE_STATUSES = {"locked", "available", "in_progress", "paused", "verified", "mastered"}
VALID_RES_STATUSES = {"inbox", "triaged", "integrated", "completed", "archived"}
VALID_RES_TYPES = {"video", "article", "paper", "interactive", "book_chapter", "exercise", "tool"}
VALID_RES_COSTS = {"free", "freemium", "paid"}
VALID_EV_STATUSES = {"draft", "verified", "superseded"}
VALID_AI_ASSIST = {"none", "socratic_hints", "adversarial_review", "guided_solution"}
VALID_ERROR_CATS = {"intuition", "notation", "logic_or_types", "implementation_bug", "edge_case", None}
VALID_PACE_MODES = {"minimum", "standard", "deep"}
VALID_BY_HAND_FORMATS = {"paper", "spreadsheet", "combined"}
VALID_TUTOR_CHANNELS = {"antigravity_subscription", "gemini_web_gem", "api_or_local"}


VALID_LESSON_BRIEF_KEYS = {
    "overview",
    "learning_outcomes",
    "real_world_applications",
    "careers",
    "contrast_resources",
    "production_trap",
    "mastery_signal",
}


def is_valid_https_url(val: object) -> bool:
    if not isinstance(val, str) or not val.strip():
        return False
    parsed = urlparse(val)
    return parsed.scheme == "https" and bool(parsed.netloc)


def load_yaml(path: pathlib.Path) -> dict:
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"{path}: se esperaba un mapeo YAML en la raíz")
    return data


def is_valid_conf(val: object) -> bool:
    return isinstance(val, int) and not isinstance(val, bool) and 1 <= val <= 5


def main() -> int:
    errors: list[str] = []

    # 1. Archivos clave obligatorios
    required_files = [
        "GEMINI.md",
        ".agents/rules/tutor-socratico.md",
        ".agents/skills/sesion-estudio/SKILL.md",
        ".agents/skills/unslop/SKILL.md",
        ".agents/skills/unslop/LICENSE",
        ".agents/skills/unslop-anything/SKILL.md",
        ".agents/skills/unslop-anything/LICENSE",
        "memory/STUDENT_STATE.md",
        "curriculum/curriculum.yaml",
        "progress/progress.yaml",
        "progress/evidence_log.yaml",
        ".graphifyignore",
        "package.json",
        "tsconfig.json",
    ]
    for rel in required_files:
        if not (ROOT / rel).is_file():
            errors.append(f"Falta archivo requerido: {rel}")

    # 2. Tamaño de memoria viva (< 150 líneas)
    mem_path = ROOT / "memory/STUDENT_STATE.md"
    if mem_path.is_file():
        line_count = len(mem_path.read_text(encoding="utf-8").splitlines())
        if line_count >= 150:
            errors.append(f"memory/STUDENT_STATE.md excede 150 líneas ({line_count})")

    # 3. Límite WIP en resources/inbox/
    inbox_dir = ROOT / "resources/inbox"
    inbox_items = (
        [p for p in inbox_dir.iterdir() if p.is_file() and p.name != "README.md"]
        if inbox_dir.is_dir()
        else []
    )
    if len(inbox_items) > 5:
        errors.append(f"resources/inbox/ supera el límite WIP de 5 ({len(inbox_items)})")

    # 4. Catálogo de recursos (inspecciona TODOS los *.yaml sin sobrescribir duplicados)
    res_map: dict[str, dict] = {}
    catalog_dir = ROOT / "resources/catalog"
    for rp in sorted(catalog_dir.glob("*.yaml")) if catalog_dir.is_dir() else []:
        if not RES_ID_RE.match(rp.stem):
            errors.append(f"resources/catalog/{rp.name}: nombre de archivo debe cumplir RES-###.yaml")
        r = load_yaml(rp)
        rid = str(r.get("id", ""))
        if not RES_ID_RE.match(rid):
            errors.append(f"{rp.name}: ID inválido '{rid}'")
        if rid != rp.stem:
            errors.append(f"{rp.name}: ID '{rid}' no coincide con el nombre de archivo '{rp.stem}'")
        if rid in res_map:
            errors.append(f"ID de recurso duplicado: {rid}")
            continue
        status = r.get("status")
        if status not in VALID_RES_STATUSES:
            errors.append(f"{rid}: status inválido '{status}'")
        if r.get("type") not in VALID_RES_TYPES:
            errors.append(f"{rid}: type inválido '{r.get('type')}'")
        if r.get("cost") not in VALID_RES_COSTS:
            errors.append(f"{rid}: cost inválido '{r.get('cost')}'")
        if not is_valid_https_url(r.get("url")):
            errors.append(f"{rid}: url debe usar https:// válido (recibido {r.get('url')!r})")
        pillars = r.get("pillars", [])
        if not isinstance(pillars, list) or not pillars or not set(pillars).issubset(VALID_PILLARS):
            errors.append(f"{rid}: pillars inválidos '{pillars}'")
        if r.get("curriculum_stage") not in VALID_STAGES:
            errors.append(f"{rid}: curriculum_stage inválido '{r.get('curriculum_stage')}'")
        if status in {"triaged", "integrated", "completed"} and not r.get("triaged_at"):
            errors.append(f"{rid}: status '{status}' requiere triaged_at")
        if status == "integrated":
            bha = r.get("by_hand_adaptation") or {}
            for k in ("core_concept", "manual_task", "verification_step"):
                if not bha.get(k):
                    errors.append(f"{rid}: recurso integrated requiere by_hand_adaptation.{k}")
        if status == "completed" and not r.get("completed_at"):
            errors.append(f"{rid}: recurso completed requiere completed_at")
        if status == "archived" and not r.get("archived_reason"):
            errors.append(f"{rid}: recurso archived requiere archived_reason")
        res_map[rid] = r

    # 5. Currículo y DAG
    cur = load_yaml(ROOT / "curriculum/curriculum.yaml")
    modules = cur.get("modules", [])
    mod_map: dict[str, dict] = {}
    for m in modules:
        mid = str(m.get("id", ""))
        if not MODULE_ID_RE.match(mid):
            errors.append(f"curriculum.yaml: ID de módulo inválido '{mid}'")
        if mid in mod_map:
            errors.append(f"curriculum.yaml: módulo duplicado '{mid}'")
            continue
        if m.get("pillar") not in VALID_PILLARS:
            errors.append(f"{mid}: pillar inválido '{m.get('pillar')}'")
        if m.get("curriculum_stage") not in VALID_STAGES:
            errors.append(f"{mid}: curriculum_stage inválido '{m.get('curriculum_stage')}'")
        raw_resources = m.get("resources")
        if raw_resources is None:
            raw_resources = []
        if not isinstance(raw_resources, list):
            errors.append(f"{mid}: resources debe ser una lista")
            mod_resources: set[str] = set()
        else:
            mod_resources = set()
            for rid in raw_resources:
                if not isinstance(rid, str) or rid not in res_map:
                    errors.append(f"{mid}: recurso inexistente '{rid}'")
                else:
                    mod_resources.add(rid)
        if "lesson_brief" in m:
            lb = m.get("lesson_brief")
            if not isinstance(lb, dict):
                errors.append(f"{mid}: lesson_brief debe ser un mapeo YAML")
            else:
                extra_keys = sorted(set(lb.keys()) - VALID_LESSON_BRIEF_KEYS)
                if extra_keys:
                    errors.append(f"{mid}: lesson_brief contiene claves desconocidas {extra_keys}")
                for sk in ("overview", "production_trap", "mastery_signal"):
                    val = lb.get(sk)
                    if not isinstance(val, str) or not val.strip():
                        errors.append(f"{mid}: lesson_brief.{sk} debe ser un string no vacío")
                for lk in ("learning_outcomes", "real_world_applications", "careers", "contrast_resources"):
                    val = lb.get(lk)
                    if not isinstance(val, list) or not val or not all(isinstance(x, str) and x.strip() for x in val):
                        errors.append(f"{mid}: lesson_brief.{lk} debe ser una lista no vacía de strings no vacíos")
                    elif len(set(val)) != len(val):
                        errors.append(f"{mid}: lesson_brief.{lk} contiene entradas duplicadas")
                cr = lb.get("contrast_resources")
                if isinstance(cr, list):
                    for rid in cr:
                        if not isinstance(rid, str) or not rid.strip():
                            continue
                        if rid not in res_map:
                            errors.append(f"{mid}: lesson_brief.contrast_resources referencia recurso inexistente '{rid}'")
                        else:
                            if rid not in mod_resources:
                                errors.append(f"{mid}: lesson_brief.contrast_resources incluye '{rid}' pero '{mid}.resources' no lo contiene")
                            r_status = res_map[rid].get("status")
                            if r_status in {"archived", "inbox"}:
                                errors.append(f"{mid}: lesson_brief.contrast_resources no puede usar recurso con status '{r_status}': '{rid}'")
        if m.get("content_ready") is True:
            stages = m.get("stages") or {}
            if set(stages.keys()) != VALID_STAGE_KEYS:
                errors.append(f"{mid}: content_ready exige stages con {sorted(VALID_STAGE_KEYS)}")
            for pkey, pval in (m.get("paths") or {}).items():
                if not (ROOT / str(pval)).exists():
                    errors.append(f"{mid}: path '{pkey}' no existe en disco: {pval}")
        mod_map[mid] = m

    if len(mod_map) != 26:
        errors.append(f"Se esperaban 26 módulos en curriculum.yaml, hay {len(mod_map)}")

    solid_edges = 0
    opt_edges = 0
    adj: dict[str, list[str]] = {mid: [] for mid in mod_map}
    for mid, m in mod_map.items():
        raw_pre = m.get("prerequisites")
        for pre in raw_pre if isinstance(raw_pre, list) else []:
            if not isinstance(pre, str) or pre not in mod_map:
                errors.append(f"{mid}: prerequisite inexistente '{pre}'")
            else:
                adj[pre].append(mid)
                solid_edges += 1
        raw_opt = m.get("optional_prerequisites")
        for pre in raw_opt if isinstance(raw_opt, list) else []:
            if not isinstance(pre, str) or pre not in mod_map:
                errors.append(f"{mid}: optional_prerequisite inexistente '{pre}'")
            else:
                adj[pre].append(mid)
                opt_edges += 1

    color: dict[str, int] = {mid: 0 for mid in mod_map}

    def dfs(u: str) -> None:
        color[u] = 1
        for v in adj[u]:
            if color[v] == 1:
                errors.append(f"Ciclo detectado en el DAG: {u} -> {v}")
            elif color[v] == 0:
                dfs(v)
        color[u] = 2

    for mid in mod_map:
        if color[mid] == 0:
            dfs(mid)

    # Bidireccionalidad RES-*.mapped_modules <-> curriculum.yaml.resources
    for rid, r in res_map.items():
        raw_mm = r.get("mapped_modules")
        for mm in raw_mm if isinstance(raw_mm, list) else []:
            if not isinstance(mm, str) or mm not in mod_map:
                errors.append(f"{rid}: mapped_modules referencia módulo inexistente '{mm}'")
            elif not isinstance(mod_map[mm].get("resources"), list) or rid not in mod_map[mm]["resources"]:
                errors.append(f"{rid}: mapeado a '{mm}' pero '{mm}.resources' no incluye '{rid}'")
    for mid, m in mod_map.items():
        raw_res = m.get("resources")
        for rid in raw_res if isinstance(raw_res, list) else []:
            if isinstance(rid, str) and rid in res_map:
                raw_mm = res_map[rid].get("mapped_modules")
                if not isinstance(raw_mm, list) or mid not in raw_mm:
                    errors.append(f"{mid}: referencia '{rid}' pero '{rid}.mapped_modules' no incluye '{mid}'")

    # 6. Evidence log
    ev_doc = load_yaml(ROOT / "progress/evidence_log.yaml")
    entries = ev_doc.get("entries", [])
    seen_ev: set[str] = set()
    ev_map: dict[str, dict] = {}
    for ev in entries:
        eid = str(ev.get("id", ""))
        if not EV_ID_RE.match(eid):
            errors.append(f"evidence_log.yaml: ID inválido '{eid}'")
        if eid in seen_ev:
            errors.append(f"evidence_log.yaml: ID duplicado '{eid}'")
            continue
        seen_ev.add(eid)
        ev_map[eid] = ev
        if ev.get("module_id") not in mod_map:
            errors.append(f"{eid}: module_id inexistente '{ev.get('module_id')}'")
        if ev.get("stage") not in VALID_STAGE_KEYS:
            errors.append(f"{eid}: stage inválido '{ev.get('stage')}'")
        if ev.get("status") not in VALID_EV_STATUSES:
            errors.append(f"{eid}: status inválido '{ev.get('status')}'")
        if ev.get("ai_assistance") not in VALID_AI_ASSIST:
            errors.append(f"{eid}: ai_assistance inválido '{ev.get('ai_assistance')}'")
        if ev.get("error_category") not in VALID_ERROR_CATS:
            errors.append(f"{eid}: error_category inválido '{ev.get('error_category')}'")
        for cf in ("confidence_before", "confidence_after"):
            if ev.get(cf) is not None and not is_valid_conf(ev.get(cf)):
                errors.append(f"{eid}: {cf} debe ser entero 1..5 (recibido {ev.get(cf)!r})")
        ap = ev.get("artifact_path")
        if not ap or not (ROOT / str(ap)).exists():
            errors.append(f"{eid}: artifact_path no existe en disco: {ap!r}")
        for sap in ev.get("secondary_artifacts", []):
            if not (ROOT / str(sap)).exists():
                errors.append(f"{eid}: secondary_artifacts no existe en disco: {sap!r}")

    # Verificar evidence_ids en recursos
    for rid, r in res_map.items():
        eids = r.get("evidence_ids", [])
        for eid in eids:
            if eid not in ev_map:
                errors.append(f"{rid}: evidence_id inexistente '{eid}'")
        if r.get("status") == "completed":
            verified_mods = {
                ev_map[eid]["module_id"]
                for eid in eids
                if eid in ev_map and ev_map[eid].get("status") == "verified"
            }
            for mm in r.get("mapped_modules", []):
                if mm not in verified_mods:
                    errors.append(f"{rid}: completed sin EV verified para módulo mapeado '{mm}'")

    # 7. Progress, transiciones y regla anti-impostor (guided_solution)
    prog = load_yaml(ROOT / "progress/progress.yaml")
    profile = prog.get("student_profile", {})
    if profile.get("pace_mode") not in VALID_PACE_MODES:
        errors.append(f"progress.yaml: pace_mode inválido '{profile.get('pace_mode')}'")
    if profile.get("by_hand_format") not in VALID_BY_HAND_FORMATS:
        errors.append(f"progress.yaml: by_hand_format inválido '{profile.get('by_hand_format')}'")
    if profile.get("ai_tutor_channel") not in VALID_TUTOR_CHANNELS:
        errors.append(f"progress.yaml: ai_tutor_channel inválido '{profile.get('ai_tutor_channel')}'")
    wip_limit = prog.get("active_wip_limit", 2)
    if not isinstance(wip_limit, int) or isinstance(wip_limit, bool) or wip_limit < 1:
        errors.append(f"progress.yaml: active_wip_limit debe ser entero >= 1 (recibido {wip_limit!r})")
    p_mods = prog.get("modules", {})
    if set(p_mods.keys()) != set(mod_map.keys()):
        missing = sorted(set(mod_map.keys()) - set(p_mods.keys()))
        extra = sorted(set(p_mods.keys()) - set(mod_map.keys()))
        errors.append(f"progress.yaml desalineado con curriculum.yaml: faltan={missing} sobran={extra}")

    in_progress_count = 0
    for mid, pm in p_mods.items():
        st = pm.get("status")
        if st not in VALID_MODULE_STATUSES:
            errors.append(f"progress.yaml {mid}: status inválido '{st}'")
        if st == "in_progress":
            in_progress_count += 1
        sc = pm.get("stages_completed", {})
        if set(sc.keys()) != VALID_STAGE_KEYS:
            errors.append(f"progress.yaml {mid}: stages_completed debe tener {sorted(VALID_STAGE_KEYS)}")

        waived = pm.get("waived_via_e0") is True
        if waived:
            wref = pm.get("waived_assessment_ref")
            if not wref or not str(wref).startswith("progress/assessments/") or not (ROOT / str(wref)).is_file():
                errors.append(f"{mid}: waived_via_e0 requiere waived_assessment_ref existente en progress/assessments/")

        # Regla anti-impostor: guided_solution no cierra ninguna etapa como completada/verified
        mod_evs = [ev for ev in ev_map.values() if ev.get("module_id") == mid and ev.get("status") == "verified"]
        for sk in VALID_STAGE_KEYS:
            if sc.get(sk) is True and not waived:
                stage_evs = [ev for ev in mod_evs if ev.get("stage") == sk]
                if stage_evs and all(ev.get("ai_assistance") == "guided_solution" for ev in stage_evs):
                    errors.append(f"{mid}: etapa '{sk}' marcada true pero solo tiene evidencia guided_solution")

        if st in {"verified", "mastered"} and not waived:
            if not all(sc.get(sk) is True for sk in VALID_STAGE_KEYS):
                errors.append(f"{mid}: status '{st}' requiere las 4 etapas de stages_completed en true")
            if not pm.get("completed_at"):
                errors.append(f"{mid}: status '{st}' requiere completed_at")
            if not is_valid_conf(pm.get("confidence_after")):
                errors.append(f"{mid}: status '{st}' requiere confidence_after entero 1..5")
            fs_ok = [
                ev for ev in mod_evs
                if ev.get("stage") == "from_scratch" and ev.get("ai_assistance") == "none"
            ]
            if not fs_ok:
                errors.append(f"{mid}: status '{st}' requiere EV verified de from_scratch con ai_assistance: none")
            feyn_id = pm.get("feynman_defense_evidence_id")
            feyn = ev_map.get(str(feyn_id)) if feyn_id else None
            if not feyn or feyn.get("module_id") != mid or feyn.get("stage") != "synthesis" or feyn.get("status") != "verified":
                errors.append(f"{mid}: status '{st}' requiere feynman_defense_evidence_id válido (stage: synthesis, status: verified)")
            if st == "mastered":
                rs = pm.get("review_schedule") or {}
                if (rs.get("review_count") or 0) < 2:
                    errors.append(f"{mid}: status 'mastered' requiere review_count >= 2")
                if not is_valid_conf(pm.get("confidence_after")) or pm["confidence_after"] < 4:
                    errors.append(f"{mid}: status 'mastered' requiere confidence_after >= 4")
                if not feyn or feyn.get("ai_assistance") != "adversarial_review":
                    errors.append(f"{mid}: status 'mastered' requiere feynman_defense_evidence_id con ai_assistance: adversarial_review")

    if isinstance(wip_limit, int) and not isinstance(wip_limit, bool) and in_progress_count > wip_limit:
        errors.append(f"WIP excedido: {in_progress_count} módulos en in_progress (límite {wip_limit})")

    print(
        f"Summary: {len(mod_map)} modules, {solid_edges} solid + {opt_edges} optional edges, "
        f"{len(res_map)} resources, {len(entries)} evidence entries, "
        f"{len(inbox_items)}/5 inbox, {in_progress_count}/{wip_limit} active WIP"
    )
    if errors:
        print("VALIDATION FAILED:")
        for e in errors:
            print(f" - {e}")
        return 1
    print("ALL VALIDATION CHECKS PASSED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
