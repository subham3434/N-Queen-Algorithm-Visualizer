package nqueens;

import javax.swing.*;
import java.awt.*;

/**
 * MainFrame.java
 * The main application window JFrame assembling all modular Swing panels
 * styled with the modern light technical theme.
 */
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
        getContentPane().setBackground(new Color(244, 247, 251)); // #F4F7FB

        JPanel headerPanel = createHeaderPanel();
        add(headerPanel, BorderLayout.NORTH);

        JPanel centerContainer = new JPanel(new GridBagLayout());
        centerContainer.setBackground(new Color(244, 247, 251)); // #F4F7FB
        centerContainer.add(boardPanel);
        add(centerContainer, BorderLayout.CENTER);

        JPanel rightSidebar = new JPanel();
        rightSidebar.setLayout(new BoxLayout(rightSidebar, BoxLayout.Y_AXIS));
        rightSidebar.setBackground(new Color(255, 255, 255)); // #FFFFFF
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
        header.setBackground(new Color(255, 255, 255)); // #FFFFFF
        header.setBorder(BorderFactory.createCompoundBorder(
                BorderFactory.createMatteBorder(0, 0, 1, 0, new Color(226, 232, 240)),
                BorderFactory.createEmptyBorder(12, 20, 12, 20)
        ));

        JLabel titleLabel = new JLabel("N-Queens Algorithm Visualizer");
        titleLabel.setFont(new Font("SansSerif", Font.BOLD, 20));
        titleLabel.setForeground(new Color(23, 32, 51)); // #172033

        JLabel subtitleLabel = new JLabel("Object-Oriented Backtracking Simulation");
        subtitleLabel.setFont(new Font("SansSerif", Font.PLAIN, 12));
        subtitleLabel.setForeground(new Color(100, 116, 139)); // #64748B

        header.add(titleLabel, BorderLayout.WEST);
        header.add(subtitleLabel, BorderLayout.EAST);
        return header;
    }
}
