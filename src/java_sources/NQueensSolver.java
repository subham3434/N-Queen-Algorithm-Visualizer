package nqueens;

import java.util.ArrayList;
import java.util.List;

public class NQueensSolver {
    private int n;
    private int[] queens;
    private List<int[]> solutions;
    public long recursiveCalls;
    public long validPlacements;
    public long invalidPlacements;
    public long backtrackingOperations;

    public NQueensSolver(int n) {
        this.n = Math.max(4, Math.min(14, n));
        this.queens = new int[this.n];
        this.solutions = new ArrayList<>();
        resetBoard();
    }

    public void resetBoard() {
        for (int i = 0; i < n; i++) {
            queens[i] = -1;
        }
        solutions.clear();
        recursiveCalls = 0;
        validPlacements = 0;
        invalidPlacements = 0;
        backtrackingOperations = 0;
    }

    public void setN(int n) {
        this.n = Math.max(4, Math.min(14, n));
        this.queens = new int[this.n];
        resetBoard();
    }

    public boolean isSafe(int row, int col) {
        for (int i = 0; i < row; i++) {
            int prevCol = queens[i];
            if (prevCol == col || Math.abs(prevCol - col) == Math.abs(i - row)) {
                return false;
            }
        }
        return true;
    }

    public int[] findAttackingQueen(int row, int col) {
        for (int i = 0; i < row; i++) {
            int prevCol = queens[i];
            if (prevCol == col) {
                return new int[]{i, prevCol, 1}; // 1 = column conflict
            }
            if (Math.abs(prevCol - col) == Math.abs(i - row)) {
                return new int[]{i, prevCol, 2}; // 2 = diagonal conflict
            }
        }
        return null;
    }

    public void placeQueen(int row, int col) {
        queens[row] = col;
        validPlacements++;
    }

    public void removeQueen(int row, int col) {
        queens[row] = -1;
        backtrackingOperations++;
    }

    public void backtrack(int row) {
        recursiveCalls++;
        if (row == n) {
            solutions.add(queens.clone());
            return;
        }

        for (int col = 0; col < n; col++) {
            if (isSafe(row, col)) {
                placeQueen(row, col);
                backtrack(row + 1);
                removeQueen(row, col);
            } else {
                invalidPlacements++;
            }
        }
    }

    public List<int[]> solveNQueens() {
        resetBoard();
        backtrack(0);
        return solutions;
    }

    public List<int[]> getAllSolutions() {
        if (solutions.isEmpty()) {
            solveNQueens();
        }
        return solutions;
    }

    public int getN() { return n; }
    public int[] getQueens() { return queens; }
    public long getRecursiveCalls() { return recursiveCalls; }
    public long getValidPlacements() { return validPlacements; }
    public long getInvalidPlacements() { return invalidPlacements; }
    public long getBacktrackingOperations() { return backtrackingOperations; }
}
