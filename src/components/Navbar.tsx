/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Crown, Code, BookOpen, PlayCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: 'visualizer' | 'code' | 'guide';
  setActiveTab: (tab: 'visualizer' | 'code' | 'guide') => void;
}

export function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <header className="flex items-center justify-between gap-8 px-8 py-4 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-3.5 whitespace-nowrap shrink-0">
        <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] flex items-center justify-center text-white shadow-md shadow-[#1E3A8A]/20">
          <Crown className="w-5 h-5 text-[#38BDF8]" />
        </div>
        <div>
          <span className="text-base font-bold tracking-tight text-[#172033] block">
            N-Queens Algorithm Visualizer
          </span>
          <span className="text-xs text-[#64748B] block -mt-0.5">Java Swing & Desktop Studio</span>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-2 text-sm font-medium text-[#64748B]">
        <button
          onClick={() => setActiveTab('visualizer')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
            activeTab === 'visualizer'
              ? 'bg-[#1E3A8A] text-white shadow-md shadow-[#1E3A8A]/20 font-semibold'
              : 'hover:bg-[#F4F7FB] hover:text-[#172033]'
          }`}
        >
          <PlayCircle className="w-4 h-4 text-[#38BDF8]" />
          Interactive Visualizer
        </button>
        <button
          onClick={() => setActiveTab('code')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
            activeTab === 'code'
              ? 'bg-[#1E3A8A] text-white shadow-md shadow-[#1E3A8A]/20 font-semibold'
              : 'hover:bg-[#F4F7FB] hover:text-[#172033]'
          }`}
        >
          <Code className="w-4 h-4 text-[#38BDF8]" />
          Java Source Code (8 Classes)
        </button>
        <button
          onClick={() => setActiveTab('guide')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
            activeTab === 'guide'
              ? 'bg-[#1E3A8A] text-white shadow-md shadow-[#1E3A8A]/20 font-semibold'
              : 'hover:bg-[#F4F7FB] hover:text-[#172033]'
          }`}
        >
          <BookOpen className="w-4 h-4 text-[#38BDF8]" />
          Algorithm Guide
        </button>
      </nav>

      <div className="flex items-center gap-3 shrink-0">
        <span className="px-3.5 py-1.5 text-xs font-mono font-medium rounded-full bg-[#1E3A8A]/10 text-[#1E3A8A] border border-[#1E3A8A]/20">
          Light Theme v2.0
        </span>
      </div>
    </header>
  );
}
