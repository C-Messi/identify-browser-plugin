
import { Market, PortfolioItem } from './types';

export const ALL_MARKETS: Market[] = [
  {
    id: 'm1',
    title: 'Trump to win 2024 Election?',
    icon: '🏛️',
    category: 'Politics',
    probability: 52,
    polyProbability: 54,
    volume: '$1.2B',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, prob: 45 + Math.random() * 15 }))
  },
  {
    id: 'm2',
    title: 'OpenAI to release GPT-5 by end of 2024?',
    icon: '🤖',
    category: 'Tech',
    probability: 28,
    polyProbability: 25,
    volume: '$45M',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, prob: 20 + Math.random() * 20 }))
  },
  {
    id: 'm3',
    title: 'Bitcoin hits $100k in 2024?',
    icon: '₿',
    category: 'Crypto',
    probability: 65,
    polyProbability: 62,
    volume: '$240M',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, prob: 50 + Math.random() * 25 }))
  },
  {
    id: 'm4',
    title: 'Fed to cut rates in September?',
    icon: '💵',
    category: 'Macro',
    probability: 88,
    polyProbability: 91,
    volume: '$89M',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, prob: 80 + Math.random() * 15 }))
  },
  {
    id: 'm5',
    title: 'Zuckerberg vs Musk Cage Match?',
    icon: '🥊',
    category: 'Tech',
    probability: 5,
    polyProbability: 4,
    volume: '$12M',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, prob: 2 + Math.random() * 8 }))
  },
  {
    id: 'm6',
    title: 'SpaceX Starship orbital success?',
    icon: '🚀',
    category: 'Tech',
    probability: 72,
    polyProbability: 75,
    volume: '$31M',
    history: Array.from({ length: 20 }, (_, i) => ({ time: `${i}:00`, prob: 60 + Math.random() * 20 }))
  }
];

export const MOCK_PORTFOLIO: PortfolioItem[] = [
  {
    marketId: 'm1',
    shares: 500,
    side: 'Yes',
    avgPrice: 0.48,
    market: ALL_MARKETS[0]
  },
  {
    marketId: 'm3',
    shares: 120,
    side: 'No',
    avgPrice: 0.35,
    market: ALL_MARKETS[2]
  }
];
