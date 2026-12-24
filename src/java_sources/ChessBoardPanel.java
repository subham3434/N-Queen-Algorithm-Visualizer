package nqueens;

import javax.swing.*;
import java.awt.*;

/**
 * ChessBoardPanel.java
 * Renders chessboard grid, queens, attack paths, conflict highlights (red/coral),
 * evaluation highlights (light blue #38BDF8), valid placements (green #22C55E),
 * and backtracking highlights (orange #F59E0B).
 */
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
        setBackground(new Color(244, 247, 251)); // #F4F7FB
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

        // Draw row highlight in light blue #38BDF8 when evaluating
        if (activeRow >= 0 && activeRow < n && !isCheckingSafe) {
            g2d.setColor(new Color(56, 189, 248, 30));
            g2d.fillRect(startX, startY + activeRow * cellSize, cellSize * n, cellSize);
        }

        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                int x = startX + c * cellSize;
                int y = startY + r * cellSize;

                if ((r + c) % 2 == 0) {
                    g2d.setColor(new Color(241, 245, 249)); // #F1F5F9
                } else {
                    g2d.setColor(new Color(51, 65, 85));   // #334155
                }

                // Color rules:
                // Light blue #38BDF8: Current cell being evaluated
                // Green #22C55E: Valid queen placement
                // Red/coral #EF4444: Invalid position / conflict
                // Orange #F59E0B: Backtracking
                if (r == activeRow && c == activeCol) {
                    if (isCheckingSafe) {
                        if (lastIsSafeResult) {
                            g2d.setColor(new Color(34, 197, 94, 230)); // Green #22C55E
                        } else {
                            g2d.setColor(new Color(239, 68, 68, 230)); // Red/coral #EF4444
                        }
                    } else {
                        g2d.setColor(new Color(56, 189, 248, 220)); // Light blue #38BDF8
                    }
                } else if (r == attRow && c == attCol) {
                    g2d.setColor(new Color(239, 68, 68, 200)); // Attacking queen highlight in red/coral
                } else {
                    if (isAttacked(r, c)) {
                        g2d.setColor(new Color(239, 68, 68, 45)); // Conflicting attack path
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

        // Draw conflicting line / attack indicator between active cell and attacking queen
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
}
