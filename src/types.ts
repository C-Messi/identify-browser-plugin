
export interface Market {
  id: string;
  title: string;
  icon: string;
  category: 'Politics' | 'Tech' | 'Sports' | 'Crypto' | 'Macro';
  probability: number;
  polyProbability: number;
  history: { time: string; prob: number }[];
  volume: string;
}

export interface PortfolioItem {
  marketId: string;
  shares: number;
  side: 'Yes' | 'No';
  avgPrice: number;
  market: Market;
}

export type LayoutView = 'home' | 'detail';
export type ExpandState = 'portfolio' | 'relevant';
export type PageContext = 'Politics' | 'Tech' | 'Crypto' | 'General';
