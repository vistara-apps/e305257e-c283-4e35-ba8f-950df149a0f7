'use client';

import { Wallet } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-surface">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">x402</span>
          </div>
          <span className="text-xl font-bold text-fg">AI B-Roll Foundry</span>
        </div>
        
        <button className="flex items-center gap-2 bg-primary hover:bg-accent text-white px-4 py-2 rounded-lg transition-all">
          <Wallet className="w-4 h-4" />
          <span>Connect Wallet</span>
        </button>
      </div>
    </header>
  );
}
