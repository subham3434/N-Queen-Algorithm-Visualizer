package nqueens;

import javax.swing.*;
import java.awt.*;

/**
 * ExplanationPanel.java
 * Text pane explaining algorithm decisions in real time, styled with light theme.
 */
public class ExplanationPanel extends JPanel {
    private JTextArea textArea;

    public ExplanationPanel() {
        setBackground(new Color(255, 255, 255)); // #FFFFFF
        setBorder(BorderFactory.createTitledBorder(
                BorderFactory.createLineBorder(new Color(226, 232, 240)),
                "Algorithm Explanation", 0, 0, new Font("SansSerif", Font.BOLD, 12), new Color(23, 32, 51)
        ));
        setLayout(new BorderLayout());

        textArea = new JTextArea("Welcome to N-Queens Visualizer.\nSelect board size and press Start to run backtracking.");
        textArea.setEditable(false);
        textArea.setBackground(new Color(244, 247, 251)); // #F4F7FB
        textArea.setForeground(new Color(23, 32, 51));     // #172033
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
}
