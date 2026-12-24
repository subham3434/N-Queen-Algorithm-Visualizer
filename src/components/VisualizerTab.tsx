/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, RotateCcw, Crown, Cpu, CheckCircle2 } from 'lucide-react';

export function VisualizerTab() {
  const [boardSize, setBoardSize] = useState<number>(8);
  const [queens, setQueens] = useState<number[]>(new Array(8).fill(-1));
  const [activeCell, setActiveCell] = useState<{ row: number; col: number } | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(50);
  const [nodesVisited, setNodesVisited] = useState<number>(0);
  const [solutionsFound, setSolutionsFound] = useState<number>(0);
  const [status, setStatus] = useState<string>('Ready');
  const [explanation, setExplanation] = useState<string>('Select board size and press Start to run backtracking simulation.');

  const solverState = useRef({
    row: 0,
    col: 0,
    queens: new Array(8).fill(-1),
    nodes: 0,
    solutions: 0,
    isComplete: false,
  });

  useEffect(() => {
    solverState.current = {
      row: 0,
      col: 0,
      queens: new Array(boardSize).fill(-1),
      nodes: 0,
      solutions: 0,
      isComplete: false,
    };
    setQueens(new Array(boardSize).fill(-1));
    setActiveCell(null);
    setNodesVisited(0);
    setSolutionsFound(0);
    setStatus('Ready');
    setExplanation(`Board size set to ${boardSize}x${boardSize}. Ready to begin.`);
    setIsPlaying(false);
  }, [boardSize]);

  const isSafe = (r: number, c: number, qArr: number[]) => {
    for (let i = 0; i < r; i++) {
      const prevCol = qArr[i];
      if (prevCol === c || Math.abs(prevCol - c) === Math.abs(i - r)) {
        return false;
      }
    }
    return true;
  };

  const stepAlgorithm = () => {
    const state = solverState.current;
    const n = boardSize;

    if (state.row >= n || state.isComplete) {
      setIsPlaying(false);
      setStatus('Completed');
      setExplanation(`Search complete. Found ${state.solutions} total solutions.`);
      return;
    }

    state.nodes++;
    setActiveCell({ row: state.row, col: state.col });

    if (isSafe(state.row, state.col, state.queens)) {
      state.queens[state.row] = state.col;
      setQueens([...state.queens]);
      setExplanation(`Placed queen at Row ${state.row}, Col ${state.col}. Position is safe.`);

      state.row++;
      state.col = 0;

      if (state.row >= n) {
        state.solutions++;
        setSolutionsFound(state.solutions);
        setExplanation(`Solution #${state.solutions} found successfully! Backtracking to find more.`);
        state.row--;
        state.col = state.queens[state.row] + 1;
      }
    } else {
      setExplanation(`Conflict detected at Row ${state.row}, Col ${state.col}. Trying next column.`);
      state.col++;
    }

    while (state.col >= n && state.row >= 0) {
      if (state.row < 0) break;
      state.col = state.queens[state.row] + 1;
      state.queens[state.row] = -1;
      state.row--;
      setExplanation(`Backtracking: No valid column in row, returning to previous row.`);
      if (state.row < 0) {
        state.isComplete = true;
        setIsPlaying(false);
        setStatus('Finished');
        setExplanation(`All solution branches explored. Total solutions: ${state.solutions}`);
        break;
      }
    }

    setNodesVisited(state.nodes);
    setQueens([...state.queens]);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const delay = Math.max(10, 550 - speed * 5);
    const interval = setInterval(() => {
      stepAlgorithm();
    }, delay);
    return () => clearInterval(interval);
  }, [isPlaying, speed, boardSize]);

  const handleStart = () => setIsPlaying(true);
  const handlePause = () => setIsPlaying(false);
  const handleStep = () => {
    if (status === 'Completed' || status === 'Finished') return;
    setStatus('Running');
    stepAlgorithm();
  };
  const handleReset = () => {
    setIsPlaying(false);
    solverState.current = {
      row: 0,
      col: 0,
      queens: new Array(boardSize).fill(-1),
      nodes: 0,
      solutions: 0,
      isComplete: false,
    };
    setQueens(new Array(boardSize).fill(-1));
    setActiveCell(null);
    setNodesVisited(0);
    setSolutionsFound(0);
    setStatus('Ready');
    setExplanation('Reset board. Ready to begin solving.');
  };

  return (
    <div className="max-w-[1600px] mx-auto px-6 py-8 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-[#172033] tracking-tight flex items-center gap-3">
            <Crown className="w-6 h-6 text-[#2563EB]" />
            N-Queens Algorithm Visualizer
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Visualizing the backtracking algorithm solving the classic N-Queens chess puzzle with high fidelity.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#F4F7FB] px-4 py-2 rounded-xl border border-[#E2E8F0]">
            <span className="text-xs text-[#64748B]">Status:</span>
            <span className="text-xs font-mono font-semibold text-[#2563EB]">{status}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-8 shadow-sm flex flex-col items-center justify-center min-h-[550px]">
          <div className="flex items-center justify-between w-full mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]"></span>
              <h2 className="text-base font-semibold text-[#172033]">Chessboard Grid ({boardSize} × {boardSize})</h2>
            </div>
            <span className="text-xs font-mono text-[#64748B] bg-[#F4F7FB] px-3 py-1 rounded-lg border border-[#E2E8F0]">
              Backtracking Engine Active
            </span>
          </div>

          <div className="aspect-square w-full max-w-[500px] bg-[#F1F5F9] p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-center shadow-inner">
            <div
              className="grid w-full h-full gap-[3px] bg-[#E2E8F0] p-[3px] rounded-lg overflow-hidden shadow-sm"
              style={{
                gridTemplateColumns: `repeat(${boardSize}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${boardSize}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: boardSize }).map((_, r) =>
                Array.from({ length: boardSize }).map((_, c) => {
                  const isDark = (r + c) % 2 === 1;
                  const hasQueen = queens[r] === c;
                  const isActive = activeCell?.row === r && activeCell?.col === c;

                  return (
                    <div
                      key={`${r}-${c}`}
                      className={`relative flex items-center justify-center transition-all duration-150 ${
                        isActive
                          ? 'bg-[#38BDF8] ring-2 ring-[#2563EB] z-10 scale-[1.02]'
                          : isDark
                          ? 'bg-[#334155]'
                          : 'bg-[#F1F5F9]'
                      }`}
                    >
                      {c === 0 && <span className={`absolute left-1 top-0.5 text-[9px] font-mono font-bold ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>{r + 1}</span>}
                      {r === boardSize - 1 && <span className={`absolute right-1 bottom-0.5 text-[9px] font-mono font-bold ${isDark ? 'text-slate-300' : 'text-slate-500'}`}>{String.fromCharCode(97 + c)}</span>}

                      {hasQueen && (
                        <div className="w-3/4 h-3/4 rounded-xl bg-[#1E3A8A] flex items-center justify-center shadow-md transform transition-all animate-in fade-in zoom-in duration-200">
                          <Crown className="w-1/2 h-1/2 text-[#38BDF8]" />
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <p className="text-xs text-[#64748B] mt-6 text-center">
            Highlighted cells indicate current cell being evaluated. Dark blue pieces represent placed queens.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#172033]">Control Panel</h3>
              <div className="flex items-center gap-2">
                <label className="text-xs text-[#64748B]">Board Size (N):</label>
                <select
                  value={boardSize}
                  onChange={(e) => setBoardSize(parseInt(e.target.value))}
                  className="bg-[#F4F7FB] border border-[#E2E8F0] text-[#172033] text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  {[4, 5, 6, 7, 8, 9, 10, 11, 12].map((sz) => (
                    <option key={sz} value={sz}>{sz} × {sz}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              <button
                onClick={isPlaying ? handlePause : handleStart}
                className={`flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-semibold text-xs text-white shadow-sm transition-all active:scale-95 ${
                  isPlaying
                    ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/20'
                    : 'bg-[#1E3A8A] hover:bg-[#172554] shadow-[#1E3A8A]/20'
                }`}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={handleStep}
                disabled={isPlaying}
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-semibold text-xs text-white bg-[#2563EB] hover:bg-[#1d4ed8] border border-transparent disabled:opacity-50 transition-all active:scale-95 shadow-sm"
              >
                <SkipForward className="w-4 h-4" />
                Step
              </button>
              <button
                onClick={handleReset}
                className="col-span-2 flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-semibold text-xs text-[#172033] bg-[#F4F7FB] hover:bg-slate-200 border border-[#E2E8F0] transition-all active:scale-95"
              >
                <RotateCcw className="w-4 h-4 text-[#64748B]" />
                Reset Board
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-[#E2E8F0]">
              <div className="flex justify-between text-xs text-[#64748B]">
                <span>Simulation Speed</span>
                <span className="font-mono text-[#2563EB] font-bold">{speed}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(parseInt(e.target.value))}
                className="w-full accent-[#2563EB] bg-[#E2E8F0] rounded-lg h-2 cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <Cpu className="w-4 h-4 text-[#2563EB]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#172033]">Statistics Panel</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F4F7FB] border border-[#E2E8F0] p-4 rounded-xl">
                <span className="text-xs text-[#64748B] block mb-1">Nodes Visited</span>
                <span className="text-2xl font-mono font-bold text-[#172033]">{nodesVisited.toLocaleString()}</span>
              </div>
              <div className="bg-[#F4F7FB] border border-[#E2E8F0] p-4 rounded-xl">
                <span className="text-xs text-[#64748B] block mb-1">Solutions Found</span>
                <span className="text-2xl font-mono font-bold text-[#16A34A]">{solutionsFound.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-3 flex-grow">
            <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#172033]">Algorithm Explanation</h3>
            </div>
            <div className="bg-[#F4F7FB] border border-[#E2E8F0] p-4 rounded-xl flex-grow font-mono text-xs text-[#172033] leading-relaxed overflow-y-auto max-h-36 shadow-inner">
              {explanation}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
