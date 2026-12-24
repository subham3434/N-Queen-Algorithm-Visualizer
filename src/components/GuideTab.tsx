/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BookOpen, Cpu, Layers, CheckCircle2 } from 'lucide-react';

export function GuideTab() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col gap-10">
      <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-8 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/10 border border-[#1E3A8A]/20 flex items-center justify-center text-[#1E3A8A]">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#172033] tracking-tight">N-Queens Problem & Java Architecture Guide</h1>
            <p className="text-sm text-[#64748B] font-mono">Understanding Backtracking and Swing Component Separation</p>
          </div>
        </div>
        <p className="text-[#172033] text-sm leading-relaxed">
          The N-Queens puzzle is the problem of placing <span className="text-[#2563EB] font-mono font-bold">N</span> chess queens on an <span className="text-[#2563EB] font-mono font-bold">N × N</span> chessboard so that no two queens threaten each other. Thus, a solution requires that no two queens share the same row, column, or diagonal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#22C55E]/10 border border-[#22C55E]/20 flex items-center justify-center text-[#22C55E]">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#172033]">Backtracking Strategy</h3>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            The backtracking algorithm tests queen placements row by row. When a placement leads to a conflict where no further column in the current row is safe, the algorithm backtracks to the previous row, shifts the queen to the next available column, and continues the search.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#38BDF8]/10 border border-[#38BDF8]/20 flex items-center justify-center text-[#2563EB]">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#172033]">Clean Separation of Concerns</h3>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Following strict object-oriented principles, algorithmic logic (<span className="text-[#2563EB] font-mono">NQueensSolver</span>) is fully isolated from UI rendering (<span className="text-[#2563EB] font-mono">ChessBoardPanel</span>) and event control (<span className="text-[#2563EB] font-mono">VisualizerController</span>).
          </p>
        </div>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl p-8 shadow-sm flex flex-col gap-6">
        <h3 className="text-lg font-bold text-[#172033]">Implemented Java Swing Classes</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: 'Main.java', role: 'Application entry point & Look & Feel initialization' },
            { name: 'MainFrame.java', role: 'Main window frame container organizing panels' },
            { name: 'NQueensSolver.java', role: 'Backtracking algorithm engine & state rules' },
            { name: 'ChessBoardPanel.java', role: 'Custom Java 2D Graphics chessboard grid renderer' },
            { name: 'ControlPanel.java', role: 'Playback buttons, size selector & speed slider' },
            { name: 'StatisticsPanel.java', role: 'Live counters for nodes visited & solutions found' },
            { name: 'ExplanationPanel.java', role: 'Real-time algorithmic step logger & explanation' },
            { name: 'VisualizerController.java', role: 'Mediator controller connecting UI and solver' },
          ].map((item, idx) => (
            <div key={item.name} className="flex items-start gap-3 p-3.5 bg-[#F4F7FB] rounded-xl border border-[#E2E8F0]">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A] mt-0.5 shrink-0" />
              <div>
                <span className="text-sm font-mono font-bold text-[#172033] block">{item.name}</span>
                <span className="text-xs text-[#64748B] block">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
