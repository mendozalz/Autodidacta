"""P1-E1-M01 — Zona limpia (Python 3.12 puro, sin IA generadora).

Implementa cada función a partir de tus derivaciones en `lab-ui/` o `by_hand.md`.
Verificación:
    python3 -m unittest -v practice/python_ds/P1-E1-M01/test_logic.py
"""

from collections.abc import Sequence
from dataclasses import dataclass


@dataclass(frozen=True)
class AccessInput:
    """Entradas booleanas de la regla de acceso."""

    esta_autenticado: bool
    es_admin: bool
    tiene_permiso: bool


@dataclass(frozen=True)
class UserSession:
    """Conteo de sesiones activas de un usuario."""

    name: str
    active_sessions: int


def can_access_negated(inp: AccessInput) -> bool:
    """Devuelve el equivalente sin `not` externo de:
    `not (esta_autenticado and (es_admin or tiene_permiso))`
    aplicando las Leyes de De Morgan.
    """
    raise NotImplementedError("TODO: implementar can_access_negated usando De Morgan")


def implies(a: bool, b: bool) -> bool:
    """Implicación material A -> B (veritativo-funcional, MIT 6.042J / SEP)."""
    raise NotImplementedError("TODO: implementar implies")


def contrapositive(a: bool, b: bool) -> bool:
    """Contrapositivo de A -> B (¬B -> ¬A)."""
    raise NotImplementedError("TODO: implementar contrapositive")


def every_user_has_active_session(users: Sequence[UserSession]) -> bool:
    """Cuantificador: 'Para todo usuario u, active_sessions >= 1'.

    Debe devolver True para la secuencia vacía (verdad vacua).
    """
    raise NotImplementedError("TODO: implementar every_user_has_active_session")


def negated_every_user_has_active_session(users: Sequence[UserSession]) -> bool:
    """Negación lógica exacta de `every_user_has_active_session(users)`.

    Debe evaluar `not (u.active_sessions >= 1)` mediante cuantificador existencial
    (sin limitarse a negar la llamada anterior), de modo que la dualidad
    `¬(∀u P(u)) ≡ ∃u ¬P(u)` se cumpla incluso fuera de ℕ (ej. valores negativos).
    """
    raise NotImplementedError(
        "TODO: implementar negated_every_user_has_active_session"
    )


def describe_value(value: str | int | float | bool) -> str:
    """Discriminación de tipos estricta:
    - str   -> f"texto:{len(value)}"
    - bool  -> f"booleano:{'V' if value else 'F'}"
    - int | float -> f"numero:{value}"

    Nota PEP 285: en Python `bool` es subclase de `int`; comprueba `bool`
    antes que `int` o `float` para no clasificar `True`/`False` como número.
    """
    raise NotImplementedError("TODO: implementar describe_value respetando PEP 285")
