package nqueens;

import javax.swing.*;
import java.awt.*;

/**
 * StatisticsPanel.java
 * Displays algorithm statistics styled with light theme colors.
 */
public class StatisticsPanel extends JPanel {
    private JLabel solutionsLabel, evaluatedLabel, validLabel, invalidLabel, backtrackLabel, recursiveLabel, timeLabel, statusLabel;

    public StatisticsPanel() {
        setBackground(new Color(255, 255, 255)); // #FFFFFF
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
        label.setForeground(new Color(100, 116, 139)); // #64748B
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
}
