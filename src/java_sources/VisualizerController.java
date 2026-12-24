package nqueens;

import javax.swing.Timer;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.util.List;

/**
 * VisualizerController.java
 * Coordinates real-time algorithm visualization, nonlinear speed scaling,
 * batch processing for high speed, and Instant Solve.
 */
public class VisualizerController {
    private MainFrame mainFrame;
    private ChessBoardPanel boardPanel;
    private ControlPanel controlPanel;
    private StatisticsPanel statsPanel;
    private ExplanationPanel explanationPanel;
    private NQueensSolver solver;
    private Timer timer;

    private int currentRow = 0;
    private int currentCol = 0;
    private long startTime;
    private boolean isPaused = false;
    private int currentSolutionIndex = -1;
    private long positionsEvaluated = 0;
    private int currentSpeed = 50;

    public VisualizerController(MainFrame mainFrame, ChessBoardPanel boardPanel,
                                ControlPanel controlPanel, StatisticsPanel statsPanel,
                                ExplanationPanel explanationPanel) {
        this.mainFrame = mainFrame;
        this.boardPanel = boardPanel;
        this.controlPanel = controlPanel;
        this.statsPanel = statsPanel;
        this.explanationPanel = explanationPanel;
        this.solver = new NQueensSolver(8);

        solver.getAllSolutions();

        timer = new Timer(50, new ActionListener() {
            @Override
            public void actionPerformed(ActionEvent e) {
                stepSimulationBatch();
            }
        });
    }

    public void onBoardSizeChanged(int n) {
        timer.stop();
        solver.setN(n);
        boardPanel.setBoardSize(n);
        solver.getAllSolutions();
        onReset();
        explanationPanel.setExplanation("Board size changed to " + n + "x" + n + ".");
    }

    public void onStart() {
        if (!timer.isRunning()) {
            if (isPaused) {
                isPaused = false;
                timer.start();
                explanationPanel.setExplanation("Simulation resumed.");
            } else {
                onReset();
                startTime = System.currentTimeMillis();
                timer.start();
                explanationPanel.setExplanation("Starting recursive backtracking algorithm for N = " + solver.getN());
            }
        }
    }

    public void onPause() {
        if (timer.isRunning()) {
            timer.stop();
            isPaused = true;
            updateUIStats("Paused");
            explanationPanel.setExplanation("Simulation paused.");
        }
    }

    public void onResume() { onStart(); }

    public void onStep() {
        if (timer.isRunning()) onPause();
        stepSimulation();
    }

    public void onInstantSolve() {
        timer.stop();
        isPaused = false;
        startTime = System.currentTimeMillis();
        
        // Execute backtracking solver without animation delay to find first solution
        solver.resetBoard();
        List<int[]> solutions = solver.solveNQueens();
        
        if (!solutions.isEmpty()) {
            int[] firstSol = solutions.get(0);
            System.arraycopy(firstSol, 0, solver.getQueens(), 0, firstSol.length);
            boardPanel.setQueens(firstSol);
            boardPanel.clearEvaluation();
            currentSolutionIndex = 0;
            
            StringBuilder coords = new StringBuilder();
            for (int i = 0; i < firstSol.length; i++) {
                coords.append("(").append(i).append(",").append(firstSol[i]).append(") ");
            }
            
            updateUIStats("Completed (Instant Solve)");
            explanationPanel.setExplanation("Instant Solve completed successfully!\nFirst valid solution found at: " + coords.toString() + "\nTotal solutions for N = " + solver.getN() + " is " + solutions.size() + ".");
        } else {
            updateUIStats("Completed");
            explanationPanel.setExplanation("No solutions exist for N = " + solver.getN());
        }
    }

    public void onNextSolution() {
        List<int[]> solutions = solver.getAllSolutions();
        if (solutions.isEmpty()) return;
        timer.stop();
        isPaused = true;
        currentSolutionIndex = (currentSolutionIndex + 1) % solutions.size();
        int[] sol = solutions.get(currentSolutionIndex);
        System.arraycopy(sol, 0, solver.getQueens(), 0, sol.length);
        boardPanel.setQueens(sol);
        boardPanel.clearEvaluation();

        StringBuilder coords = new StringBuilder();
        for (int i = 0; i < sol.length; i++) {
            coords.append("(").append(i).append(",").append(sol[i]).append(") ");
        }

        updateUIStats("Solution " + (currentSolutionIndex + 1) + "/" + solutions.size());
        explanationPanel.setExplanation("Solution Management: Displaying Solution #" + (currentSolutionIndex + 1) + " of " + solutions.size() + ".\nQueen Coordinates: " + coords.toString());
    }

    public void onPreviousSolution() {
        List<int[]> solutions = solver.getAllSolutions();
        if (solutions.isEmpty()) return;
        timer.stop();
        isPaused = true;
        currentSolutionIndex = (currentSolutionIndex - 1 + solutions.size()) % solutions.size();
        int[] sol = solutions.get(currentSolutionIndex);
        System.arraycopy(sol, 0, solver.getQueens(), 0, sol.length);
        boardPanel.setQueens(sol);
        boardPanel.clearEvaluation();

        StringBuilder coords = new StringBuilder();
        for (int i = 0; i < sol.length; i++) {
            coords.append("(").append(i).append(",").append(sol[i]).append(") ");
        }

        updateUIStats("Solution " + (currentSolutionIndex + 1) + "/" + solutions.size());
        explanationPanel.setExplanation("Solution Management: Displaying Solution #" + (currentSolutionIndex + 1) + " of " + solutions.size() + ".\nQueen Coordinates: " + coords.toString());
    }

    public void onReset() {
        timer.stop();
        isPaused = false;
        solver.resetBoard();
        boardPanel.setBoardSize(solver.getN());
        boardPanel.setQueens(solver.getQueens());
        boardPanel.clearEvaluation();
        currentRow = 0;
        currentCol = 0;
        positionsEvaluated = 0;
        currentSolutionIndex = -1;
        updateUIStats("Ready");
        explanationPanel.setExplanation("Board reset. Ready to restart visualization.");
    }

    public void onSpeedChanged(int speedValue) {
        currentSpeed = speedValue;
        int delay;
        if (speedValue <= 10) {
            delay = 500 - (speedValue * 30); // 500ms to 200ms
        } else if (speedValue <= 50) {
            delay = 200 - ((speedValue - 10) * 3); // 200ms to 80ms
        } else if (speedValue <= 90) {
            delay = 80 - ((speedValue - 50) * 1.5); // 80ms to 20ms
        } else {
            delay = 5; // Max speed
        }
        timer.setDelay(Math.max(2, delay));
    }

    private void updateUIStats(String status) {
        long elapsed = startTime > 0 ? System.currentTimeMillis() - startTime : 0;
        List<int[]> solutions = solver.getAllSolutions();
        statsPanel.updateStats(
                solutions.size(),
                positionsEvaluated,
                solver.getValidPlacements(),
                solver.getInvalidPlacements(),
                solver.getBacktrackingOperations(),
                solver.getRecursiveCalls(),
                elapsed,
                status
        );
    }

    private void stepSimulation() {
        stepSingleSimulation();
    }

    private void stepSimulationBatch() {
        int batchSize = currentSpeed > 90 ? (currentSpeed > 98 ? 50 : 10) : 1;
        for (int b = 0; b < batchSize; b++) {
            boolean finished = stepSingleSimulation();
            if (finished) break;
        }
    }

    private boolean stepSingleSimulation() {
        int n = solver.getN();
        List<int[]> solutions = solver.getAllSolutions();

        if (currentRow >= n) {
            timer.stop();
            updateUIStats("Completed");
            explanationPanel.setExplanation("Search complete! Total solutions: " + solutions.size());
            return true;
        }

        positionsEvaluated++;
        boolean safe = solver.isSafe(currentRow, currentCol);

        if (safe) {
            boardPanel.evaluateCell(currentRow, currentCol, true, -1, -1);
            explanationPanel.setExplanation("Position (Row " + (currentRow + 1) + ", Col " + (currentCol + 1) + ") is safe — placing queen successfully.");
            solver.placeQueen(currentRow, currentCol);
            boardPanel.setQueens(solver.getQueens());
            
            currentRow++;
            currentCol = 0;

            if (currentRow >= n) {
                explanationPanel.setExplanation("Solution discovered! Valid configuration found across all rows.");
                currentRow--;
                currentCol = solver.getQueens()[currentRow] + 1;
            }
        } else {
            // Find exact attacking queen
            int[] att = solver.findAttackingQueen(currentRow, currentCol);
            if (att != null) {
                int attRow = att[0];
                int attCol = att[1];
                int conflictType = att[2];
                String conflictName = (conflictType == 1) ? "column attack" : "diagonal attack";
                
                boardPanel.evaluateCell(currentRow, currentCol, false, attRow, attCol);
                explanationPanel.setExplanation("Position (Row " + (currentRow + 1) + ", Col " + (currentCol + 1) + ") conflicts with queen at (Row " + (attRow + 1) + ", Col " + (attCol + 1) + ") due to a " + conflictName + " — trying next column.");
            } else {
                boardPanel.evaluateCell(currentRow, currentCol, false, -1, -1);
                explanationPanel.setExplanation("Conflict detected at Row " + (currentRow + 1) + ", Col " + (currentCol + 1) + " — trying next column.");
            }
            solver.invalidPlacements++;
            currentCol++;
        }

        while (currentCol >= n && currentRow >= 0) {
            if (currentRow < 0) break;
            currentCol = solver.getQueens()[currentRow] + 1;
            solver.removeQueen(currentRow, currentCol);
            boardPanel.setQueens(solver.getQueens());
            explanationPanel.setExplanation("Backtracking operation: removing queen from Row " + (currentRow + 1) + " — returning to previous row.");
            currentRow--;
            if (currentRow < 0) {
                timer.stop();
                updateUIStats("Finished");
                explanationPanel.setExplanation("Search finished. Total solutions: " + solutions.size());
                return true;
            }
        }

        updateUIStats("Running");
        return false;
    }
}
