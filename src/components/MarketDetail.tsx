
import React, { useState } from 'react';
import { Market } from '../types';
import { MarketChart } from './MarketChart';
import { ChevronLeft, Info, TrendingUp, RefreshCcw } from 'lucide-react';

interface MarketDetailProps {
  market: Market;
  onBack: () => void;
}

export const MarketDetail: React.FC<MarketDetailProps> = ({ market, onBack }) => {
  const [selectedSide, setSelectedSide] = useState<'Yes' | 'No' | null>(null);
  const [amount, setAmount] = useState('100');

  const handleTrade = () => {
    alert(`Order Placed: ${amount} USDC on ${selectedSide}`);
  };

  return (
    <div className="flex flex-col w-full h-full bg-[#FBFBFA]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 bg-transparent sticky top-0 z-10 shrink-0">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 hover:bg-zinc-100 rounded-full transition-colors text-zinc-900"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-black text-zinc-900 text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 truncate max-w-[200px]">
           {market.category}
        </span>
        <div className="w-9" />
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-8">
        {/* Title */}
        <div className="space-y-2">
           <span className="text-4xl">{market.icon}</span>
           <h1 className="text-2xl font-black text-zinc-900 leading-tight tracking-tight">
             {market.title}
           </h1>
        </div>

        {/* Probability Comparison - Minimalist Blocks */}
        <div className="grid grid-cols-2 gap-px bg-zinc-200 rounded-3xl overflow-hidden border border-zinc-200">
          <div className="bg-white p-5 flex flex-col items-center justify-center">
            <span className="text-[9px] text-zinc-400 font-black uppercase tracking-widest mb-1">IDENTIFY</span>
            <span className="text-3xl font-black text-zinc-900">{market.probability}%</span>
          </div>
          <div className="bg-white p-5 flex flex-col items-center justify-center">
            <span className="text-[9px] text-zinc-400 font-black uppercase tracking-widest mb-1">POLYMARKET</span>
            <span className="text-3xl font-black text-zinc-400">{market.polyProbability}%</span>
          </div>
        </div>

        {/* Chart Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">Analytics</h3>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-tight">24h History</span>
          </div>
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-zinc-100">
            <MarketChart data={market.history} color="#18181B" />
          </div>
        </div>

        {/* Trade Interface - High-End Minimalist */}
        <div className="space-y-4 pt-4">
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedSide('Yes')}
              className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                selectedSide === 'Yes' 
                  ? 'bg-zinc-900 text-white shadow-xl scale-[1.02]' 
                  : 'bg-white text-zinc-400 border border-zinc-100 hover:border-zinc-300'
              }`}
            >
              YES {market.probability}%
            </button>
            <button
              onClick={() => setSelectedSide('No')}
              className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                selectedSide === 'No' 
                  ? 'bg-zinc-900 text-white shadow-xl scale-[1.02]' 
                  : 'bg-white text-zinc-400 border border-zinc-100 hover:border-zinc-300'
              }`}
            >
              NO {100 - market.probability}%
            </button>
          </div>

          <div className="relative group">
             <input 
               type="number" 
               value={amount}
               onChange={(e) => setAmount(e.target.value)}
               className="w-full p-5 rounded-2xl bg-zinc-100 border-2 border-transparent focus:bg-white focus:border-zinc-900 outline-none text-xl font-black text-zinc-900 pr-16 transition-all"
               placeholder="0"
             />
             <span className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-400 font-black text-xs">USDC</span>
          </div>

          <button
            disabled={!selectedSide}
            onClick={handleTrade}
            className={`w-full py-5 rounded-3xl font-black text-[11px] uppercase tracking-[0.2em] transition-all ${
              selectedSide 
                ? 'bg-zinc-900 text-white shadow-2xl hover:bg-black active:scale-[0.98]' 
                : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
            }`}
          >
            Confirm Execution
          </button>
        </div>

        {/* Stats Footer */}
        <div className="flex justify-between items-center pt-8 opacity-40">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-3 h-3" />
            <span className="text-[9px] font-black uppercase tracking-widest">{market.volume} Volume</span>
          </div>
          <div className="flex items-center gap-1.5">
             <RefreshCcw className="w-3 h-3" />
             <span className="text-[9px] font-black uppercase tracking-widest">Realtime Sync</span>
          </div>
        </div>
      </div>
    </div>
  );
};
