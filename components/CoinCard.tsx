'use client';

import { TokenPair } from '@/types/crypto';
import { formatNumber, formatPercentage } from '@/lib/dexscreener';
import { TrendingUp, TrendingDown, Activity, Droplets } from 'lucide-react';

interface CoinCardProps {
  pair: TokenPair;
}

export default function CoinCard({ pair }: CoinCardProps) {
  const priceChange24h = pair.priceChange.h24;
  const isPositive = priceChange24h >= 0;
  
  // Generate a unique color based on the token symbol
  const colorClasses = [
    'from-purple-500/20 to-pink-500/20 border-purple-500/50',
    'from-blue-500/20 to-cyan-500/20 border-blue-500/50',
    'from-green-500/20 to-emerald-500/20 border-green-500/50',
    'from-orange-500/20 to-red-500/20 border-orange-500/50',
    'from-yellow-500/20 to-orange-500/20 border-yellow-500/50',
    'from-pink-500/20 to-rose-500/20 border-pink-500/50',
  ];
  
  const colorIndex = pair.baseToken.symbol.charCodeAt(0) % colorClasses.length;
  const colorClass = colorClasses[colorIndex];

  return (
    <div className={`bg-gradient-to-br ${colorClass} backdrop-blur-sm border rounded-xl p-6 hover:scale-105 transition-transform duration-200`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-2xl font-bold text-white">
            {pair.baseToken.symbol} ({pair.chainId})
          </h3>
          <p className="text-sm text-gray-300">{pair.baseToken.name}</p>
        </div>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${
          isPositive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span className="font-semibold">{formatPercentage(priceChange24h)}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-3xl font-bold text-white">
            ${parseFloat(pair.priceUsd).toFixed(parseFloat(pair.priceUsd) < 0.01 ? 8 : 4)}
          </p>
          <p className="text-xs text-gray-400">Current Price</p>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-700/50">
          <div>
            <div className="flex items-center gap-1 text-gray-400 mb-1">
              <Activity size={14} />
              <p className="text-xs">24h Volume</p>
            </div>
            <p className="text-sm font-semibold text-white">{formatNumber(pair.volume.h24)}</p>
          </div>

          <div>
            <div className="flex items-center gap-1 text-gray-400 mb-1">
              <Droplets size={14} />
              <p className="text-xs">Liquidity</p>
            </div>
            <p className="text-sm font-semibold text-white">{formatNumber(pair?.liquidity?.usd)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400">24h Buys</p>
            <p className="text-sm font-semibold text-green-400">{pair.txns.h24.buys}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">24h Sells</p>
            <p className="text-sm font-semibold text-red-400">{pair.txns.h24.sells}</p>
          </div>
        </div>

        {pair.marketCap && (
          <div className="pt-2 border-t border-gray-700/50">
            <p className="text-xs text-gray-400">Market Cap</p>
            <p className="text-sm font-semibold text-white">{formatNumber(pair.marketCap)}</p>
          </div>
        )}
      </div>
    </div>
  );
}
