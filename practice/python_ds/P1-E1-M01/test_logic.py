"""Tests unitarios TDD para P1-E1-M01 (Python 3.12 stdlib unittest)."""

from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))
import logic  # noqa: E402


class TestLogic(unittest.TestCase):
    def test_can_access_negated_all_8_combinations(self) -> None:
        for esta_autenticado in (False, True):
            for es_admin in (False, True):
                for tiene_permiso in (False, True):
                    expected = not (
                        esta_autenticado and (es_admin or tiene_permiso)
                    )
                    inp = logic.AccessInput(
                        esta_autenticado=esta_autenticado,
                        es_admin=es_admin,
                        tiene_permiso=tiene_permiso,
                    )
                    self.assertEqual(
                        logic.can_access_negated(inp),
                        expected,
                        f"Falló para ({esta_autenticado}, {es_admin}, {tiene_permiso})",
                    )

    def test_implies_truth_table(self) -> None:
        self.assertEqual(logic.implies(True, True), True)
        self.assertEqual(logic.implies(True, False), False)
        self.assertEqual(logic.implies(False, True), True)
        self.assertEqual(logic.implies(False, False), True)

    def test_contrapositive_matches_implies(self) -> None:
        for a in (False, True):
            for b in (False, True):
                self.assertEqual(
                    logic.contrapositive(a, b),
                    logic.implies(a, b),
                    f"Falló para ({a}, {b})",
                )

    def test_quantifier_duality_including_empty_and_negative(self) -> None:
        cases: list[list[logic.UserSession] | tuple[logic.UserSession, ...]] = [
            (),
            [
                logic.UserSession(name="Ana", active_sessions=2),
                logic.UserSession(name="Luis", active_sessions=1),
            ],
            [
                logic.UserSession(name="Ana", active_sessions=2),
                logic.UserSession(name="Luis", active_sessions=0),
            ],
            (logic.UserSession(name="Mara", active_sessions=0),),
            # Caso fuera de N: verifica negación exacta `not (s >= 1)`
            (logic.UserSession(name="Edge", active_sessions=-1),),
        ]

        for users in cases:
            all_active = logic.every_user_has_active_session(users)
            exists_inactive = logic.negated_every_user_has_active_session(users)
            self.assertEqual(
                exists_inactive,
                not all_active,
                f"Dualidad rota para {users!r}",
            )

        self.assertEqual(logic.every_user_has_active_session(()), True)
        self.assertEqual(logic.negated_every_user_has_active_session(()), False)
        self.assertEqual(logic.every_user_has_active_session(cases[2]), False)
        self.assertEqual(logic.negated_every_user_has_active_session(cases[2]), True)
        self.assertEqual(logic.every_user_has_active_session(cases[4]), False)
        self.assertEqual(logic.negated_every_user_has_active_session(cases[4]), True)

    def test_describe_value_respects_pep285(self) -> None:
        self.assertEqual(logic.describe_value(""), "texto:0")
        self.assertEqual(logic.describe_value("hola"), "texto:4")
        self.assertEqual(logic.describe_value(True), "booleano:V")
        self.assertEqual(logic.describe_value(False), "booleano:F")
        self.assertEqual(logic.describe_value(-7), "numero:-7")
        self.assertEqual(logic.describe_value(0), "numero:0")
        self.assertEqual(logic.describe_value(1), "numero:1")
        self.assertEqual(logic.describe_value(42), "numero:42")
        self.assertEqual(logic.describe_value(3.5), "numero:3.5")


if __name__ == "__main__":
    unittest.main()
