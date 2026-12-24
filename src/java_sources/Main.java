package nqueens;

import javax.swing.SwingUtilities;
import javax.swing.UIManager;

/**
 * Main.java
 * Entry point for the N-Queens Algorithm Visualizer desktop application.
 * Initializes the Swing Look and Feel and launches the MainFrame on the Event Dispatch Thread.
 */
public class Main {
    public static void main(String[] args) {
        // Set modern dark look and feel if available, or fallback to system L&F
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

        // Launch UI on Event Dispatch Thread
        SwingUtilities.invokeLater(() -> {
            MainFrame frame = new MainFrame();
            frame.setVisible(true);
        });
    }
}
