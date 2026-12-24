/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export class NQueensSolverLogic {
  private n: number;
  private queens: number[];
  private solutions: number[][];
  private recursiveCalls: number;
  private validPlacements: number;
  private invalidPlacements: number;
  private backtrackingOperations: number;

  constructor(n: number) {
    this.n = Math.max(4, Math.min(14, n));
    this.queens = new Array(this.n).fill(-1);
    this.solutions = [];
    this.recursiveCalls = 0;
    this.validPlacements = 0;
    this.invalidPlacements = 0;
    this.backtrackingOperations = 0;
  }

  public resetBoard(): void {
    this.queens = new Array(this.n).fill(-1);
    this.solutions = [];
    this.recursiveCalls = 0;
    this.validPlacements = 0;
    this.invalidPlacements = 0;
    this.backtrackingOperations = 0;
  }

  public setN(n: number): void {
    this.n = Math.max(4, Math.min(14, n));
    this.resetBoard();
  }

  public getN(): number {
    return this.n;
  }

  public isSafe(row: number, col: number): boolean {
    for (let i = 0; i < row; i++) {
      const prevCol = this.queens[i];
      if (prevCol === col || Math.abs(prevCol - col) === Math.abs(i - row)) {
        return false;
      }
    }
    return true;
  }

  public placeQueen(row: number, col: number): void {
    this.queens[row] = col;
    this.validPlacements++;
  }

  public removeQueen(row: number, col: number): void {
    this.queens[row] = -1;
    this.backtrackingOperations++;
  }

  public backtrack(row: number = 0): void {
    this.recursiveCalls++;
    const n = this.n;

    if (row === n) {
      this.solutions.push([...this.queens]);
      return;
    }

    for (let col = 0; col < n; col++) {
      if (this.isSafe(row, col)) {
        this.placeQueen(row, col);
        this.backtrack(row + 1);
        this.removeQueen(row, col);
      } else {
        this.invalidPlacements++;
      }
    }
  }

  public solveNQueens(): number[][] {
    this.resetBoard();
    this.backtrack(0);
    return this.solutions;
  }

  public getAllSolutions(): number[][] {
    if (this.solutions.length === 0) {
      this.solveNQueens();
    }
    return this.solutions;
  }

  public getQueens(): number[] {
    return this.queens;
  }

  public getStats() {
    return {
      recursiveCalls: this.recursiveCalls,
      validPlacements: this.validPlacements,
      invalidPlacements: this.invalidPlacements,
      backtrackingOperations: this.backtrackingOperations,
      solutionsCount: this.solutions.length,
    };
  }
}
