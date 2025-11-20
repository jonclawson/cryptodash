'use client';

import { useState, useEffect } from 'react';
import { TokenPair } from '@/types/crypto';
import { getTrendingPairs, searchPairsByFilters } from '@/lib/dexscreener';
import CoinCard from '@/components/CoinCard';
import ActivityFeed from '@/components/ActivityFeed';
import PriceChart from '@/components/PriceChart';
import FilterMenu from '@/components/FilterMenu';
import { RefreshCw, TrendingUp } from 'lucide-react';

export default function Home() {
  const [pairs, setPairs] = useState<TokenPair[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPair, setSelectedPair] = useState<TokenPair | null>(null);
  const [selectedTokens, setSelectedTokens] = useState<string[]>([]);
  const [selectedChains, setSelectedChains] = useState<string[]>([]);

  const fetchData = async () => {
    try {
      setRefreshing(true);
      
      // If filters are applied, use filtered search
      if (selectedTokens.length > 0 || selectedChains.length > 0) {
        const data = await searchPairsByFilters(selectedTokens, selectedChains);
        setPairs(data);
      } else {
        // Otherwise use trending pairs
        const data = await getTrendingPairs();
        setPairs(data);
      }
      
      if (pairs.length > 0 && !selectedPair) {
        setSelectedPair(pairs[0]);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleFilterChange = (tokens: string[], chains: string[]) => {
    setSelectedTokens(tokens);
    setSelectedChains(chains);
  };

  useEffect(() => {
    fetchData();
    
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTokens, selectedChains]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading crypto data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 p-6">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl">
              <TrendingUp size={32} className="text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">CryptoDash</h1>
              <p className="text-gray-300">Live Community Dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <FilterMenu onFilterChange={handleFilterChange} />
            <button
              onClick={fetchData}
              disabled={refreshing}
              className={`flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all ${
                refreshing ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <RefreshCw size={18} className={refreshing ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto">
        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Coin Cards Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
            {pairs.map((pair) => (
              <div
                key={pair.pairAddress}
                onClick={() => setSelectedPair(pair)}
                className="cursor-pointer"
              >
                <CoinCard pair={pair} />
              </div>
            ))}
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-1">
            <ActivityFeed pairs={pairs} />
          </div>
        </div>

        {/* Price Chart - Full Width */}
        {selectedPair && (
          <div className="mb-6">
            <PriceChart pair={selectedPair} />
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-8 pb-4">
          <p>Data powered by DexScreener • Updates every 30 seconds</p>
          <p className="mt-2">Built with Next.js & Tailwind CSS</p>
        </footer>
      </div>
    </div>
  );
}
