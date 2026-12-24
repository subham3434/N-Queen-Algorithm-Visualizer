/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, FileText, Download } from 'lucide-react';

const javaFiles = [
  {
    name: 'Main.java',
    path: '/src/java_sources/Main.java',
    description: 'Application entry point initializing Look & Feel and launching MainFrame.',
    code: `package nqueens;

import javax.swing.SwingUtilities;
import javax.swing.UIManager;

public class Main {
    public static void main(String[] args) {
        try {
            for (UIManager.LookAndFeelInfo info : UIManager.getInstalledLookAndFeels()) {
                if ("Nimbus".equals(info.getName())) {
                    UIManager.setLookAndFeel(info.getClassName());
                    break;
                }
            }
        } catch (Exception e) {
            try {
                UIManager.setLookAndFeel(UIManager.getSystemLookAndFeelClassName());
            } catch (Exception ignored) {}
        }

        SwingUtilities.invokeLater(() -> {
            MainFrame frame = new MainFrame();
            frame.setVisible(true);
        });
    }
}`
  },
  {
    name: 'MainFrame.java',
    path: '/src/java_sources/MainFrame.java',
    description: 'Main JFrame organizing layout and coordinating UI panels.',
    code: `package nqueens;

import javax.swing.*;
import java.awt.*;

public class MainFrame extends JFrame {
    private ChessBoardPanel boardPanel;
    private ControlPanel controlPanel;
    private StatisticsPanel statsPanel;
    private ExplanationPanel explanationPanel;
    private VisualizerController controller;

    public MainFrame() {
        setTitle("N-Queens Algorithm Visualizer (Java Swing Edition)");
        setSize(1100, 750);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);

        boardPanel = new ChessBoardPanel(8);
        controlPanel = new ControlPanel();
        statsPanel = new StatisticsPanel();
        explanationPanel = new ExplanationPanel();

        controller = new VisualizerController(this, boardPanel, controlPanel, statsPanel, explanationPanel);
        controlPanel.setController(controller);

        setLayout(new BorderLayout(10, 10));
        getContentPane().setBackground(new Color(244, 247, 251));

        JPanel headerPanel = createHeaderPanel();
        add(headerPanel, BorderLayout.NORTH);

        JPanel centerContainer = new JPanel(new GridBagLayout());
        centerContainer.setBackground(new Color(244, 247, 251));
        centerContainer.add(boardPanel);
        add(centerContainer, BorderLayout.CENTER);

        JPanel rightSidebar = new JPanel();
        rightSidebar.setLayout(new BoxLayout(rightSidebar, BoxLayout.Y_AXIS));
        rightSidebar.setBackground(new Color(255, 255, 255));
        rightSidebar.setBorder(BorderFactory.createEmptyBorder(10, 10, 10, 10));

        rightSidebar.add(controlPanel);
        rightSidebar.add(Box.createRigidArea(new Dimension(0, 10)));
        rightSidebar.add(statsPanel);
        rightSidebar.add(Box.createRigidArea(new Dimension(0, 10)));
        rightSidebar.add(explanationPanel);

        add(rightSidebar, BorderLayout.EAST);
    }

    private JPanel createHeaderPanel() {
        JPanel header = new JPanel(new BorderLayout());
        header.setBackground(new Color(255, 255, 255));
        header.setBorder(BorderFactory.createCompoundBorder(
                BorderFactory.createMatteBorder(0, 0, 1, 0, new Color(226, 232, 240)),
                BorderFactory.createEmptyBorder(12, 20, 12, 20)
        ));

        JLabel titleLabel = new JLabel("N-Queens Algorithm Visualizer");
        titleLabel.setFont(new Font("SansSerif", Font.BOLD, 20));
        titleLabel.setForeground(new Color(23, 32, 51));

        JLabel subtitleLabel = new JLabel("Object-Oriented Backtracking Simulation");
        subtitleLabel.setFont(new Font("SansSerif", Font.PLAIN, 12));
        subtitleLabel.setForeground(new Color(100, 116, 139));

        header.add(titleLabel, BorderLayout.WEST);
        header.add(subtitleLabel, BorderLayout.EAST);
        return header;
    }
}`
  },
  {
    name: 'NQueensSolver.java',
    path: '/src/java_sources/NQueensSolver.java',
    description: 'Algorithmic engine implementing recursive backtracking and attacking queen detection.',
    code: `package nqueens;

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
                return new int[]{i, prevCol, 1};
            }
            if (Math.abs(prevCol - col) == Math.abs(i - row)) {
                return new int[]{i, prevCol, 2};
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
}`
  },
  {
    name: 'ChessBoardPanel.java',
    path: '/src/java_sources/ChessBoardPanel.java',
    description: 'Custom Java 2D Graphics panel rendering grid, conflict indicators, and attack paths.',
    code: `package nqueens;

import javax.swing.*;
import java.awt.*;

public class ChessBoardPanel extends JPanel {
    private int n;
    private int[] queens;
    private int activeRow = -1;
    private int activeCol = -1;
    private boolean isCheckingSafe = false;
    private boolean lastIsSafeResult = true;
    private int attRow = -1;
    private int attCol = -1;

    public ChessBoardPanel(int n) {
        this.n = n;
        this.queens = new int[n];
        for (int i = 0; i < n; i++) {
            queens[i] = -1;
        }
        setPreferredSize(new Dimension(500, 500));
        setBackground(new Color(244, 247, 251));
    }

    public void setBoardSize(int n) {
        this.n = n;
        this.queens = new int[n];
        for (int i = 0; i < n; i++) {
            queens[i] = -1;
        }
        activeRow = -1;
        activeCol = -1;
        attRow = -1;
        attCol = -1;
        repaint();
    }

    public void setQueens(int[] queens) {
        if (queens != null) {
            this.queens = queens.clone();
        }
        repaint();
    }

    public void evaluateCell(int row, int col, boolean isSafe, int attackRow, int attackCol) {
        this.activeRow = row;
        this.activeCol = col;
        this.isCheckingSafe = true;
        this.lastIsSafeResult = isSafe;
        this.attRow = attackRow;
        this.attCol = attackCol;
        repaint();
    }

    public void clearEvaluation() {
        this.activeRow = -1;
        this.activeCol = -1;
        this.isCheckingSafe = false;
        this.attRow = -1;
        this.attCol = -1;
        repaint();
    }

    @Override
    protected void paintComponent(Graphics g) {
        super.paintComponent(g);
        Graphics2D g2d = (Graphics2D) g;
        g2d.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

        int width = getWidth();
        int height = getHeight();
        int boardSize = Math.min(width, height) - 60;
        int cellSize = boardSize / n;
        int startX = (width - (cellSize * n)) / 2;
        int startY = (height - (cellSize * n)) / 2;

        if (activeRow >= 0 && activeRow < n && !isCheckingSafe) {
            g2d.setColor(new Color(56, 189, 248, 30));
            g2d.fillRect(startX, startY + activeRow * cellSize, cellSize * n, cellSize);
        }

        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                int x = startX + c * cellSize;
                int y = startY + r * cellSize;

                if ((r + c) % 2 == 0) {
                    g2d.setColor(new Color(241, 245, 249));
                } else {
                    g2d.setColor(new Color(51, 65, 85));
                }

                if (r == activeRow && c == activeCol) {
                    if (isCheckingSafe) {
                        if (lastIsSafeResult) {
                            g2d.setColor(new Color(34, 197, 94, 230));
                        } else {
                            g2d.setColor(new Color(239, 68, 68, 230));
                        }
                    } else {
                        g2d.setColor(new Color(56, 189, 248, 220));
                    }
                } else if (r == attRow && c == attCol) {
                    g2d.setColor(new Color(239, 68, 68, 200));
                } else {
                    if (isAttacked(r, c)) {
                        g2d.setColor(new Color(239, 68, 68, 45));
                    }
                }

                g2d.fillRect(x, y, cellSize, cellSize);
                g2d.setColor(new Color(226, 232, 240));
                g2d.drawRect(x, y, cellSize, cellSize);

                if (queens[r] == c) {
                    drawQueen(g2d, x + cellSize / 2, y + cellSize / 2, cellSize * 0.65, r == attRow && c == attCol);
                }
            }
        }

        if (isCheckingSafe && !lastIsSafeResult && attRow >= 0 && attCol >= 0) {
            g2d.setColor(new Color(239, 68, 68, 180));
            g2d.setStroke(new BasicStroke(3, BasicStroke.CAP_ROUND, BasicStroke.JOIN_ROUND, 1.0f, new float[]{6f, 6f}, 0.0f));
            int x1 = startX + activeCol * cellSize + cellSize / 2;
            int y1 = startY + activeRow * cellSize + cellSize / 2;
            int x2 = startX + attCol * cellSize + cellSize / 2;
            int y2 = startY + attRow * cellSize + cellSize / 2;
            g2d.drawLine(x1, y1, x2, y2);
        }

        g2d.setColor(new Color(30, 58, 138));
        g2d.setStroke(new BasicStroke(2));
        g2d.drawRect(startX, startY, cellSize * n, cellSize * n);

        g2d.setColor(new Color(100, 116, 139));
        g2d.setFont(new Font("SansSerif", Font.BOLD, 11));
        for (int i = 0; i < n; i++) {
            g2d.drawString(String.valueOf(i + 1), startX - 18, startY + i * cellSize + cellSize / 2 + 4);
            g2d.drawString(String.valueOf((char)('a' + i)), startX + i * cellSize + cellSize / 2 - 4, startY + n * cellSize + 18);
        }
    }

    private boolean isAttacked(int r, int c) {
        for (int i = 0; i < n; i++) {
            int qCol = queens[i];
            if (qCol != -1) {
                if (i == r || qCol == c || Math.abs(i - r) == Math.abs(qCol - c)) {
                    return true;
                }
            }
        }
        return false;
    }

    private void drawQueen(Graphics2D g2d, int cx, int cy, double size, boolean isAttacking) {
        int radius = (int) (size / 2);
        g2d.setColor(isAttacking ? new Color(239, 68, 68) : new Color(30, 58, 138));
        g2d.fillOval(cx - radius, cy - radius, (int) size, (int) size);
        g2d.setColor(new Color(56, 189, 248));
        g2d.setFont(new Font("SansSerif", Font.BOLD, (int)(size * 0.7)));
        FontMetrics fm = g2d.getFontMetrics();
        String q = "♕";
        g2d.drawString(q, cx - fm.stringWidth(q) / 2, cy + fm.getAscent() / 3);
    }
}`
  },
  {
    name: 'ControlPanel.java',
    path: '/src/java_sources/ControlPanel.java',
    description: 'Playback control panel with Instant Solve and nonlinear speed scaling.',
    code: `package nqueens;

import javax.swing.*;
import java.awt.*;

public class ControlPanel extends JPanel {
    private VisualizerController controller;
    private JButton startButton, pauseButton, resumeButton, instantSolveButton, stepButton, nextSolButton, prevSolButton, resetButton;
    private JComboBox<Integer> sizeComboBox;
    private JSlider speedSlider;

    public ControlPanel() {
        setBackground(new Color(255, 255, 255));
        setBorder(BorderFactory.createTitledBorder(
                BorderFactory.createLineBorder(new Color(226, 232, 240)),
                "Algorithm Controls", 0, 0, new Font("SansSerif", Font.BOLD, 12), new Color(23, 32, 51)
        ));
        setLayout(new GridLayout(6, 1, 4, 4));

        JPanel sizePanel = new JPanel(new FlowLayout(FlowLayout.LEFT));
        sizePanel.setBackground(new Color(255, 255, 255));
        JLabel sizeLabel = new JLabel("Board Size (N):");
        sizeLabel.setForeground(new Color(23, 32, 51));
        Integer[] sizes = {4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14};
        sizeComboBox = new JComboBox<>(sizes);
        sizeComboBox.setSelectedItem(8);
        sizeComboBox.addActionListener(e -> {
            if (controller != null) controller.onBoardSizeChanged((Integer) sizeComboBox.getSelectedItem());
        });
        sizePanel.add(sizeLabel);
        sizePanel.add(sizeComboBox);

        JPanel row2 = new JPanel(new GridLayout(1, 3, 4, 0));
        row2.setBackground(new Color(255, 255, 255));
        startButton = new JButton("Start");
        pauseButton = new JButton("Pause");
        resumeButton = new JButton("Resume");

        styleButton(startButton, new Color(30, 58, 138));
        styleButton(pauseButton, new Color(245, 158, 11));
        styleButton(resumeButton, new Color(34, 197, 94));

        startButton.addActionListener(e -> { if (controller != null) controller.onStart(); });
        pauseButton.addActionListener(e -> { if (controller != null) controller.onPause(); });
        resumeButton.addActionListener(e -> { if (controller != null) controller.onResume(); });

        row2.add(startButton);
        row2.add(pauseButton);
        row2.add(resumeButton);

        JPanel rowInstant = new JPanel(new FlowLayout(FlowLayout.CENTER));
        rowInstant.setBackground(new Color(255, 255, 255));
        instantSolveButton = new JButton("⚡ Instant Solve");
        styleButton(instantSolveButton, new Color(37, 99, 235));
        instantSolveButton.addActionListener(e -> { if (controller != null) controller.onInstantSolve(); });
        rowInstant.add(instantSolveButton);

        JPanel row3 = new JPanel(new GridLayout(1, 3, 4, 0));
        row3.setBackground(new Color(255, 255, 255));
        stepButton = new JButton("Step");
        nextSolButton = new JButton("Next Sol");
        prevSolButton = new JButton("Prev Sol");

        styleButton(stepButton, new Color(59, 130, 246));
        styleButton(nextSolButton, new Color(139, 92, 246));
        styleButton(prevSolButton, new Color(139, 92, 246));

        stepButton.addActionListener(e -> { if (controller != null) controller.onStep(); });
        nextSolButton.addActionListener(e -> { if (controller != null) controller.onNextSolution(); });
        prevSolButton.addActionListener(e -> { if (controller != null) controller.onPreviousSolution(); });

        row3.add(stepButton);
        row3.add(nextSolButton);
        row3.add(prevSolButton);

        JPanel row4 = new JPanel(new FlowLayout(FlowLayout.CENTER));
        row4.setBackground(new Color(255, 255, 255));
        resetButton = new JButton("Reset Board");
        styleButton(resetButton, new Color(239, 68, 68));
        resetButton.addActionListener(e -> { if (controller != null) controller.onReset(); });
        row4.add(resetButton);

        JPanel speedPanel = new JPanel(new BorderLayout());
        speedPanel.setBackground(new Color(255, 255, 255));
        JLabel speedLabel = new JLabel(" Speed:");
        speedLabel.setForeground(new Color(23, 32, 51));
        speedSlider = new JSlider(1, 100, 50);
        speedSlider.setBackground(new Color(255, 255, 255));
        speedSlider.addChangeListener(e -> {
            if (controller != null) controller.onSpeedChanged(speedSlider.getValue());
        });
        speedPanel.add(speedLabel, BorderLayout.WEST);
        speedPanel.add(speedSlider, BorderLayout.CENTER);

        add(sizePanel);
        add(row2);
        add(rowInstant);
        add(row3);
        add(row4);
        add(speedPanel);
    }

    public void setController(VisualizerController controller) { this.controller = controller; }
    private void styleButton(JButton btn, Color bg) {
        btn.setBackground(bg);
        btn.setForeground(Color.WHITE);
        btn.setFocusPainted(false);
        btn.setFont(new Font("SansSerif", Font.BOLD, 10));
    }
}`
  },
  {
    name: 'StatisticsPanel.java',
    path: '/src/java_sources/StatisticsPanel.java',
    description: 'Displays all 7 algorithm execution statistics and performance metrics.',
    code: `package nqueens;

import javax.swing.*;
import java.awt.*;

public class StatisticsPanel extends JPanel {
    private JLabel solutionsLabel, evaluatedLabel, validLabel, invalidLabel, backtrackLabel, recursiveLabel, timeLabel, statusLabel;

    public StatisticsPanel() {
        setBackground(new Color(255, 255, 255));
        setBorder(BorderFactory.createTitledBorder(
                BorderFactory.createLineBorder(new Color(226, 232, 240)),
                "Algorithm Statistics", 0, 0, new Font("SansSerif", Font.BOLD, 12), new Color(23, 32, 51)
        ));
        setLayout(new GridLayout(8, 1, 2, 2));

        solutionsLabel = createStatLabel("Solutions Found: 0");
        evaluatedLabel = createStatLabel("Positions Evaluated: 0");
        validLabel = createStatLabel("Valid Placements: 0");
        invalidLabel = createStatLabel("Invalid Placements: 0");
        backtrackLabel = createStatLabel("Backtracking Count: 0");
        recursiveLabel = createStatLabel("Recursive Calls: 0");
        timeLabel = createStatLabel("Execution Time: 0 ms");
        statusLabel = createStatLabel("Status: Ready");

        add(solutionsLabel);
        add(evaluatedLabel);
        add(validLabel);
        add(invalidLabel);
        add(backtrackLabel);
        add(recursiveLabel);
        add(timeLabel);
        add(statusLabel);
    }

    private JLabel createStatLabel(String text) {
        JLabel label = new JLabel(text);
        label.setForeground(new Color(100, 116, 139));
        label.setFont(new Font("Monospaced", Font.PLAIN, 11));
        label.setBorder(BorderFactory.createEmptyBorder(1, 5, 1, 5));
        return label;
    }

    public void updateStats(long solutions, long evaluated, long valid, long invalid, long backtrack, long recursive, long timeMs, String status) {
        solutionsLabel.setText("Solutions Found: " + solutions);
        evaluatedLabel.setText("Positions Evaluated: " + evaluated);
        validLabel.setText("Valid Placements: " + valid);
        invalidLabel.setText("Invalid Placements: " + invalid);
        backtrackLabel.setText("Backtracking Count: " + backtrack);
        recursiveLabel.setText("Recursive Calls: " + recursive);
        timeLabel.setText("Execution Time: " + timeMs + " ms");
        statusLabel.setText("Status: " + status);
    }
}`
  },
  {
    name: 'ExplanationPanel.java',
    path: '/src/java_sources/ExplanationPanel.java',
    description: 'Text pane explaining algorithm decisions in real time.',
    code: `package nqueens;

import javax.swing.*;
import java.awt.*;

public class ExplanationPanel extends JPanel {
    private JTextArea textArea;

    public ExplanationPanel() {
        setBackground(new Color(255, 255, 255));
        setBorder(BorderFactory.createTitledBorder(
                BorderFactory.createLineBorder(new Color(226, 232, 240)),
                "Algorithm Explanation", 0, 0, new Font("SansSerif", Font.BOLD, 12), new Color(23, 32, 51)
        ));
        setLayout(new BorderLayout());

        textArea = new JTextArea("Welcome to N-Queens Visualizer.\\nSelect board size and press Start to run backtracking.");
        textArea.setEditable(false);
        textArea.setBackground(new Color(244, 247, 251));
        textArea.setForeground(new Color(23, 32, 51));
        textArea.setFont(new Font("SansSerif", Font.PLAIN, 12));
        textArea.setLineWrap(true);
        textArea.setWrapStyleWord(true);

        JScrollPane scrollPane = new JScrollPane(textArea);
        scrollPane.setBorder(BorderFactory.createLineBorder(new Color(226, 232, 240)));
        add(scrollPane, BorderLayout.CENTER);
    }

    public void setExplanation(String text) {
        textArea.setText(text);
    }
}`
  },
  {
    name: 'VisualizerController.java',
    path: '/src/java_sources/VisualizerController.java',
    description: 'Real-time controller with nonlinear speed scaling, batching, and Instant Solve.',
    code: `package nqueens;

import javax.swing.Timer;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import java.util.List;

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
        stepSingleSimulation();
    }

    public void onInstantSolve() {
        timer.stop();
        isPaused = false;
        startTime = System.currentTimeMillis();
        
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
                coords.append("(").append(i + 1).append(",").append(firstSol[i] + 1).append(") ");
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
            coords.append("(").append(i + 1).append(",").append(sol[i] + 1).append(") ");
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
            coords.append("(").append(i + 1).append(",").append(sol[i] + 1).append(") ");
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
            delay = 500 - (speedValue * 30);
        } else if (speedValue <= 50) {
            delay = 200 - ((speedValue - 10) * 3);
        } else if (speedValue <= 90) {
            delay = 80 - ((speedValue - 50) * 1.5);
        } else {
            delay = 5;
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
}`
  }
];

export function JavaCodeTab() {
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentFile = javaFiles[selectedFileIndex];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentFile.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadAll = () => {
    const fullBundle = javaFiles
      .map((f) => "/* ==========================================\\n * file: " + f.name + "\\n * ========================================== */\\n\\n" + f.code + "\\n\\n")
      .join('\n');
    const blob = new Blob([fullBundle], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'NQueens_JavaSwing_Project.java';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4 bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#172033]">Java Architecture</h2>
            <p className="text-xs text-[#64748B]">8 Object-Oriented Swing Classes</p>
          </div>
          <button
            onClick={handleDownloadAll}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#1E3A8A] hover:bg-[#172554] text-white text-xs font-semibold rounded-xl shadow-sm transition-all active:scale-95"
            title="Download All Java Source Files"
          >
            <Download className="w-3.5 h-3.5" />
            Export Bundle
          </button>
        </div>

        <div className="flex flex-col gap-1.5 overflow-y-auto max-h-[550px] pr-1">
          {javaFiles.map((file, idx) => (
            <button
              key={file.name}
              onClick={() => setSelectedFileIndex(idx)}
              className={`flex items-start gap-3 p-3.5 rounded-xl text-left transition-all ${
                selectedFileIndex === idx
                  ? 'bg-[#1E3A8A]/10 border border-[#1E3A8A]/30 text-[#1E3A8A] font-semibold'
                  : 'bg-[#F4F7FB]/60 hover:bg-[#F4F7FB] text-[#172033] border border-transparent'
              }`}
            >
              <FileText className={`w-4 h-4 mt-0.5 shrink-0 ${selectedFileIndex === idx ? 'text-[#2563EB]' : 'text-[#64748B]'}`} />
              <div>
                <span className="text-sm font-mono block">{file.name}</span>
                <span className="text-[11px] text-[#64748B] block line-clamp-1">{file.description}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <div>
            <span className="text-xs font-mono text-[#2563EB] block">{currentFile.path}</span>
            <h3 className="text-base font-bold text-[#172033]">{currentFile.name}</h3>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#F4F7FB] hover:bg-slate-100 text-[#172033] text-xs font-medium rounded-xl border border-[#E2E8F0] transition-all active:scale-95"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied to Clipboard!' : 'Copy Code'}
          </button>
        </div>

        <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 overflow-x-auto max-h-[600px] shadow-inner">
          <pre className="text-xs font-mono text-[#172033] leading-relaxed">
            <code>{currentFile.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
