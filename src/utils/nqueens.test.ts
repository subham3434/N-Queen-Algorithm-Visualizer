import test from 'node:test';
import assert from 'node:assert/strict';
import { NQueensSolverLogic } from './nqueens';

test('N-Queens solution counts for N = 4 to 8', () => {
  const expectedSolutions = [
    { n: 4, count: 2 },
    { n: 5, count: 10 },
    { n: 6, count: 4 },
    { n: 7, count: 40 },
    { n: 8, count: 92 },
  ];

  for (const { n, count } of expectedSolutions) {
    const solver = new NQueensSolverLogic(n);
    const solutions = solver.solveNQueens();
    assert.equal(
      solutions.length,
      count,
      `N = ${n} should have ${count} solutions, got ${solutions.length}`
    );
  }
});

test('N-Queens metrics tracking and board limits (4 to 14)', () => {
  const solver = new NQueensSolverLogic(4);
  solver.solveNQueens();
  const stats = solver.getStats();
  assert.ok(stats.recursiveCalls > 0, 'Should track recursive calls');
  assert.ok(stats.validPlacements > 0, 'Should track valid placements');
  assert.ok(stats.backtrackingOperations > 0, 'Should track backtracking operations');

  // Test range boundary (4 to 14)
  solver.setN(14);
  assert.equal(solver.getN(), 14);
});
