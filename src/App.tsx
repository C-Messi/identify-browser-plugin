
import React, { useState, useEffect, useMemo } from 'react';
import { Market, PortfolioItem, LayoutView, ExpandState, PageContext } from './types';
import { ALL_MARKETS, MOCK_PORTFOLIO } from './mockData';
import { MarketDetail } from './components/MarketDetail';
import { 
  Wallet, 
  Search, 
  Target, 
  TrendingUp, 
  User, 
  Zap, 
  Globe,
  Settings,
  Layers
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<LayoutView>('home');
  const [expandState, setExpandState] = useState<ExpandState>('portfolio');
  const [selectedMarket, setSelectedMarket] = useState<Market | null>(null);
  const [pageContext, setPageContext] = useState<PageContext>('General');
  const [isLoading, setIsLoading] = useState(false);

  // Simulated content-aware filtering
  const relevantMarkets = useMemo(() => {
    if (pageContext === 'General') return ALL_MARKETS.slice(0, 4);
    return ALL_MARKETS.filter(m => m.category === pageContext || m.category === 'Macro');
  }, [pageContext]);

  const handleContextChange = (context: PageContext) => {
    setIsLoading(true);
    setPageContext(context);
    setExpandState('relevant');
    setTimeout(() => setIsLoading(false), 600);
  };

  const openDetail = (market: Market) => {
    setSelectedMarket(market);
    setView('detail');
  };

  const closeDetail = () => {
    setView('home');
  };

  return (
    <div className="relative w-[380px] h-[600px] overflow-hidden bg-[#FBFBFA] shadow-2xl flex flex-col font-sans select-none">
      {/* Home View Container */}
      <div className={`flex flex-col h-full transition-transform duration-300 ease-out ${view === 'detail' ? '-translate-x-full' : 'translate-x-0'}`}>
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-5 bg-transparent z-20 shrink-0">
          <div className="flex items-center gap-2.5">
            <img src="/POQ.png" alt="Logo" className="w-7 h-7 rounded-md object-cover" />
            <span className="font-black text-zinc-900 text-xl tracking-tighter uppercase">Identify</span>
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-zinc-100 rounded-full transition-all text-zinc-400">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-zinc-100 rounded-full transition-all text-zinc-400">
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Dynamic Split Layout */}
        <div className="relative flex-1 flex flex-col overflow-hidden px-4 pb-4">
          
          {/* Portfolio Card (Top) - Light Minimalist Cream/Stone */}
          <div 
            className={`absolute top-0 left-0 w-full transition-all duration-500 ease-in-out z-10 
              ${expandState === 'portfolio' ? 'h-[calc(100%-80px)]' : 'h-[60px]'}`}
            onClick={() => expandState !== 'portfolio' && setExpandState('portfolio')}
          >
            <div className={`mx-4 h-full bg-white rounded-[32px] border border-zinc-100 shadow-sm relative overflow-hidden transition-all duration-300 ${expandState !== 'portfolio' ? 'cursor-pointer hover:border-zinc-300' : ''}`}>
               <div className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between">
                    <h2 className={`font-black uppercase tracking-widest text-[10px] flex items-center gap-2 ${expandState === 'portfolio' ? 'text-zinc-900' : 'text-zinc-400'}`}>
                      <Wallet className="w-4 h-4" /> Assets
                    </h2>
                    {expandState === 'portfolio' && (
                      <span className="text-zinc-900 font-black text-sm">
                        $14,204.45
                      </span>
                    )}
                  </div>

                  {expandState === 'portfolio' && (
                    <div className="mt-6 flex-1 overflow-y-auto pr-1 space-y-3 pb-4">
                      {MOCK_PORTFOLIO.map((item) => (
                        <div 
                          key={item.marketId}
                          onClick={(e) => { e.stopPropagation(); openDetail(item.market); }}
                          className="bg-zinc-50 hover:bg-zinc-100 p-4 rounded-2xl flex items-center justify-between transition-all cursor-pointer group border border-transparent hover:border-zinc-200"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl filter grayscale-[0.5]">{item.market.icon}</span>
                            <div>
                              <p className="text-zinc-900 text-sm font-bold leading-tight line-clamp-1">{item.market.title}</p>
                              <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-wide mt-1">{item.shares} • {item.side}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-zinc-900 font-black text-sm">$482</p>
                            <p className="text-emerald-500 text-[9px] font-black uppercase">+12%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
               </div>
            </div>
          </div>

          {/* Relevant Card (Bottom) - Sophisticated Soft Gray/Blue */}
          <div 
            className={`absolute bottom-0 left-0 w-full transition-all duration-500 ease-in-out z-10 
              ${expandState === 'relevant' ? 'h-[calc(100%-80px)]' : 'h-[60px]'}`}
            onClick={() => expandState !== 'relevant' && setExpandState('relevant')}
          >
            <div className={`mx-4 h-full bg-[#F4F4F5] rounded-[32px] border border-zinc-200/50 shadow-sm relative overflow-hidden transition-all duration-300 ${expandState !== 'relevant' ? 'cursor-pointer hover:bg-zinc-200' : ''}`}>
               <div className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className={`font-black uppercase tracking-widest text-[10px] flex items-center gap-2 ${expandState === 'relevant' ? 'text-zinc-900' : 'text-zinc-400'}`}>
                      <Target className="w-4 h-4" /> Discovery
                    </h2>
                    {expandState === 'relevant' && (
                      <span className="flex items-center gap-1 text-[9px] text-zinc-500 font-black bg-white/50 px-2 py-1 rounded-full border border-zinc-200">
                         {pageContext.toUpperCase()}
                      </span>
                    )}
                  </div>

                  {expandState === 'relevant' && (
                    <>
                      <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-5">
                         Live Market Feed
                      </p>

                      <div className="flex-1 overflow-y-auto pr-1 space-y-3 pb-4">
                        {isLoading ? (
                          <div className="h-full flex items-center justify-center">
                            <div className="w-5 h-5 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin"></div>
                          </div>
                        ) : (
                          relevantMarkets.map((market) => (
                            <div 
                              key={market.id}
                              onClick={(e) => { e.stopPropagation(); openDetail(market); }}
                              className="bg-white hover:shadow-md p-4 rounded-2xl flex items-center justify-between transition-all cursor-pointer border border-zinc-100 hover:border-zinc-300"
                            >
                              <div className="flex items-center gap-4">
                                <span className="text-2xl">{market.icon}</span>
                                <div className="max-w-[160px]">
                                  <p className="text-zinc-900 text-sm font-bold leading-tight line-clamp-2">{market.title}</p>
                                  <div className="flex items-center gap-2 mt-2">
                                    <span className="text-[9px] text-zinc-400 font-black uppercase tracking-tight">Vol: {market.volume}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="bg-zinc-900 w-12 h-12 rounded-2xl flex flex-col items-center justify-center shrink-0 shadow-lg shadow-zinc-200">
                                <span className="text-white text-sm font-black leading-none">{market.probability}%</span>
                                <span className="text-[7px] text-zinc-400 font-black tracking-tighter uppercase mt-1">PROB</span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </>
                  )}
               </div>
            </div>
          </div>
        </div>

        {/* Demo Context Switcher (Bottom Controls) - Ultra Minimalist */}
        <div className="px-8 py-5 bg-transparent flex items-center justify-around z-20 shrink-0">
           <button 
             onClick={() => handleContextChange('Politics')}
             className={`p-2 rounded-xl transition-all ${pageContext === 'Politics' ? 'text-zinc-900' : 'text-zinc-300 hover:text-zinc-500'}`}
           >
             <Globe className="w-5 h-5" />
           </button>
           <button 
             onClick={() => handleContextChange('Tech')}
             className={`p-2 rounded-xl transition-all ${pageContext === 'Tech' ? 'text-zinc-900' : 'text-zinc-300 hover:text-zinc-500'}`}
           >
             <Zap className="w-5 h-5" />
           </button>
           <button 
             onClick={() => handleContextChange('Crypto')}
             className={`p-2 rounded-xl transition-all ${pageContext === 'Crypto' ? 'text-zinc-900' : 'text-zinc-300 hover:text-zinc-500'}`}
           >
             <Layers className="w-5 h-5" />
           </button>
           <button 
             onClick={() => handleContextChange('General')}
             className={`p-2 rounded-xl transition-all ${pageContext === 'General' ? 'text-zinc-900' : 'text-zinc-300 hover:text-zinc-500'}`}
           >
             <Settings className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Detail View Container Overlay */}
      <div 
        className={`absolute inset-0 z-30 transition-transform duration-300 ease-out bg-white ${
          view === 'detail' ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {selectedMarket && (
          <MarketDetail 
            market={selectedMarket} 
            onBack={closeDetail} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
