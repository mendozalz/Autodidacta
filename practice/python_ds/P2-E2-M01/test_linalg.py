"""Tests de paridad Python DS para P2-E2-M01 (compatible con unittest y pytest)."""

from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parent))
import linalg  # noqa: E402

TOL = 1e-6


class TestLinalg(unittest.TestCase):
    def assertVecClose(self, actual: list[float], expected: list[float]) -> None:
        self.assertEqual(len(actual), len(expected))
        for a, e in zip(actual, expected):
            self.assertAlmostEqual(a, e, delta=TOL)

    def assertMatClose(
        self, actual: list[list[float]], expected: list[list[float]]
    ) -> None:
        self.assertEqual(len(actual), len(expected))
        for row_a, row_e in zip(actual, expected):
            self.assertVecClose(row_a, row_e)

    def test_dot_2d_and_3d(self) -> None:
        self.assertAlmostEqual(linalg.dot([2, -1], [1, 3]), -1.0, delta=TOL)
        self.assertAlmostEqual(linalg.dot([1, 0, -2], [4, 7, 3]), -2.0, delta=TOL)

    def test_dot_invalid(self) -> None:
        with self.assertRaises(ValueError):
            linalg.dot([1, 2], [1, 2, 3])
        with self.assertRaises(ValueError):
            linalg.dot([], [])

    def test_matvec_2x2(self) -> None:
        w = [[1, 3], [-2, 4]]
        self.assertVecClose(linalg.matvec(w, [2, -1]), [-1.0, -8.0])

    def test_linear_layer_and_perturbation(self) -> None:
        w = [[1, 3], [-2, 4]]
        x = [2, -1]
        b = [0, 1]
        self.assertVecClose(linalg.linear_layer(w, x, b), [-1.0, -7.0])

        w_perturbed = [[1, 5], [-2, 4]]
        self.assertVecClose(linalg.linear_layer(w_perturbed, x, b), [-3.0, -7.0])

    def test_matvec_and_linear_layer_invalid(self) -> None:
        with self.assertRaises(ValueError):
            linalg.matvec([[1, 2, 3], [4, 5, 6]], [1, 2])
        with self.assertRaises(ValueError):
            linalg.matvec([[1, 2], [3]], [1, 2])
        with self.assertRaises(ValueError):
            linalg.matvec([[]], [])
        with self.assertRaises(ValueError):
            linalg.matvec([], [1, 2])
        with self.assertRaises(ValueError):
            linalg.linear_layer([[1, 2], [3, 4]], [1, 2], [0])
        with self.assertRaises(ValueError):
            linalg.linear_layer([[1, 2], [3, 4]], [1], [0, 0])
        with self.assertRaises(ValueError):
            linalg.linear_layer([], [1, 2], [])

    def test_matmul_3x3_and_non_commutativity(self) -> None:
        a = [[1, 2, -1], [0, 3, 2]]
        b = [[2, 1], [-1, 0], [4, 3]]
        self.assertMatClose(linalg.matmul(a, b), [[-4.0, -2.0], [5.0, 6.0]])

        p = [[1, 1], [0, 1]]
        q = [[1, 0], [1, 1]]
        pq = linalg.matmul(p, q)
        qp = linalg.matmul(q, p)
        self.assertMatClose(pq, [[2.0, 1.0], [1.0, 1.0]])
        self.assertMatClose(qp, [[1.0, 1.0], [1.0, 2.0]])
        self.assertNotEqual(pq, qp)

        m = [[1, 0, -1], [0, 1, 0], [1, -1, 0]]
        n = [[0, 1, 0], [1, 0, -1], [-1, 0, 1]]
        self.assertMatClose(
            linalg.matmul(m, n), [[1.0, 1.0, -1.0], [1.0, 0.0, -1.0], [-1.0, 1.0, 1.0]]
        )

        # Caso independiente no visto en by_hand.md: identidad 3x3
        i3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]]
        self.assertMatClose(linalg.matmul(m, i3), [[float(v) for v in row] for row in m])

    def test_matmul_invalid(self) -> None:
        with self.assertRaises(ValueError):
            linalg.matmul([[1, 2]], [[1, 2]])
        with self.assertRaises(ValueError):
            linalg.matmul([[1, 2], [3]], [[1], [2]])
        with self.assertRaises(ValueError):
            linalg.matmul([[1, 2]], [[1], [2, 3]])
        with self.assertRaises(ValueError):
            linalg.matmul([[]], [[]])
        with self.assertRaises(ValueError):
            linalg.matmul([], [[1]])


if __name__ == "__main__":
    unittest.main()
