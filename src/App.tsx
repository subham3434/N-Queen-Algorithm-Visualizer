/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { VisualizerTab } from './components/VisualizerTab';
import { JavaCodeTab } from './components/JavaCodeTab';
import { GuideTab } from './components/GuideTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<'visualizer' | 'code' | 'guide'>('visualizer');

  return (
    <div className="min-h-screen bg-[#F4F7FB] text-[#172033] flex flex-col font-sans selection:bg-[#38BDF8] selection:text-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-grow">
        {activeTab === 'visualizer' && <VisualizerTab />}
        {activeTab === 'code' && <JavaCodeTab />}
        {activeTab === 'guide' && <GuideTab />}
      </main>

      <footer className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-6 text-center text-xs text-[#64748B]">
        N-Queens Algorithm Visualizer · Java Swing Desktop Architecture & Interactive Web Studio
      </footer>
    </div>
  );
}
