package nqueens;

import javax.swing.*;
import java.awt.*;

/**
 * ControlPanel.java
 * Includes Start, Pause, Resume, Instant Solve, Step, Next/Prev Solution, Reset, and speed slider.
 */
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

        // Row 2: Start, Pause, Resume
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

        // Row 3: Instant Solve
        JPanel rowInstant = new JPanel(new FlowLayout(FlowLayout.CENTER));
        rowInstant.setBackground(new Color(255, 255, 255));
        instantSolveButton = new JButton("⚡ Instant Solve");
        styleButton(instantSolveButton, new Color(37, 99, 235));
        instantSolveButton.addActionListener(e -> { if (controller != null) controller.onInstantSolve(); });
        rowInstant.add(instantSolveButton);

        // Row 4: Step, Next Sol, Prev Sol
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

        // Row 5: Reset
        JPanel row4 = new JPanel(new FlowLayout(FlowLayout.CENTER));
        row4.setBackground(new Color(255, 255, 255));
        resetButton = new JButton("Reset Board");
        styleButton(resetButton, new Color(239, 68, 68));
        resetButton.addActionListener(e -> { if (controller != null) controller.onReset(); });
        row4.add(resetButton);

        // Row 6: Speed Slider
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
}
