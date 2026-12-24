# N-Queens Algorithm Visualizer (Java Swing Edition)

A professional, production-grade Java desktop application demonstrating advanced Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), recursion, and backtracking principles through real-time visualization of the classic N-Queens puzzle.

---

## 📌 Project Overview

The **N-Queens Algorithm Visualizer** is designed to provide developers, educators, and students with an intuitive, highly responsive desktop tool for understanding how recursive backtracking explores state-space trees. Built using **Java Swing** and **Java 2D Graphics**, the application cleanly separates algorithmic computation from user interface rendering, featuring fluid animations, live performance metrics, and complete solution navigation.

---

## 🏗️ Clean Object-Oriented Architecture

The project adheres to strict modular design principles across **8 dedicated Java classes**:

1. **`Main.java`** – Application entry point; initializes cross-platform Look & Feel and launches the main window on the Event Dispatch Thread (EDT).
2. **`MainFrame.java`** – The primary application window (`JFrame`) assembling modular panels and coordinating components.
3. **`NQueensSolver.java`** – The core algorithmic engine implementing recursive backtracking, constraint checking, and dynamic solution generation for $N = 4$ to $14$.
4. **`ChessBoardPanel.java`** – Custom `JPanel` leveraging Java 2D Graphics (`Graphics2D`) to render the chessboard grid, coordinate labels, queen pieces, active cell evaluation highlights, and diagonal attack paths.
5. **`ControlPanel.java`** – UI panel hosting playback controls (*Start, Pause, Resume, Reset, Step Forward, Next Solution, Previous Solution*), board size selectors, and animation speed sliders.
6. **`StatisticsPanel.java`** – Displays live execution statistics (*Solutions Found, Positions Evaluated, Valid Placements, Invalid Placements, Backtracking Count, Recursive Calls, Execution Time*).
7. **`ExplanationPanel.java`** – Real-time event logger explaining every algorithmic decision and backtracking step as it occurs.
8. **`VisualizerController.java`** – Mediator controller synchronizing user actions with the solver engine using a non-blocking `javax.swing.Timer`.

---

## 🧠 Algorithm Explanation & Complexity

### Backtracking Strategy
The N-Queens puzzle requires placing $N$ non-attacking queens on an $N \times N$ chessboard. The solver places queens row by row:
1. **Safety Check (`isSafe`)**: Verifies that no two queens share the same column or diagonal.
2. **Placement (`placeQueen`)**: Records a valid queen position and increments valid placement counters.
3. **Recursive Descent (`backtrack`)**: Proceeds to the next row.
4. **Backtracking (`removeQueen`)**: If a dead end is reached, the algorithm un-places the queen (backtracks), and tests the next available column.

### Complexity Analysis
- **Time Complexity**: $\mathcal{O}(N!)$ in the worst-case for generating all solutions, as the algorithm explores permutations of queen columns across rows.
- **Space Complexity**: $\mathcal{O}(N)$ auxiliary stack space for the recursion tree and board state representation.

---

## 📊 Verified Solution Counts

Tested and verified against known mathematical solution counts:
- **$N = 4$**: 2 solutions
- **$N = 5$**: 10 solutions
- **$N = 6$**: 4 solutions
- **$N = 7$**: 40 solutions
- **$N = 8$**: 92 solutions

---

## 🚀 Installation & Execution Instructions

### Prerequisites
- **Java Development Kit (JDK 17 or higher)**
- **Maven or Gradle** (optional, or standard javac compilation)

### Compilation & Running from Source
1. Clone or download the repository.
2. Navigate to the source root directory (`/src/java_sources/`).
3. Compile all source files into a package structure:
   ```bash
   javac nqueens/*.java
   ```
4. Run the application entry point:
   ```bash
   java nqueens.Main
   ```

---

## 🛠️ Technologies Used
- **Java SE (Standard Edition)**
- **Java Swing & AWT** (GUI components, layout managers)
- **Java 2D Graphics (`Graphics2D`)** (Custom chessboard and queen rendering)
- **Node.js & TypeScript Test Runner (`node:test`)** (Rigorous automated verification suite)
