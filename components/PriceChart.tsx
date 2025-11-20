'use client';

import { TokenPair } from '@/types/crypto';
import { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface PriceChartProps {
  pair: TokenPair;
}

export default function PriceChart({ pair }: PriceChartProps) {
  // Generate mock historical data based on price changes
  const chartData = useMemo(() => {
    const currentPrice = parseFloat(pair.priceUsd);
    const data = [];
    const intervals = 24; // 24 hours
    
    for (let i = intervals; i >= 0; i--) {
      const hourAgo = i;
      let priceModifier = 1;
      
      // Use actual price changes when available
      if (i === 0) {
        priceModifier = 1;
      } else if (i <= 1) {
        priceModifier = 1 - (pair.priceChange.h1 / 100);
      } else if (i <= 6) {
        priceModifier = 1 - (pair.priceChange.h6 / 100);
      } else {
        priceModifier = 1 - (pair.priceChange.h24 / 100);
      }
      
      // Add deterministic variation for a more realistic chart
      const variation = 1 + (Math.sin(i * 0.5) * 0.01);
      const price = currentPrice * priceModifier * variation;
      
      data.push({
        time: hourAgo === 0 ? 'Now' : `${hourAgo}h ago`,
        price: price,
      });
    }
    
    return data.reverse();
  }, [pair]);

  const isPositive = pair.priceChange.h24 >= 0;

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-white mb-1">
          {pair.baseToken.symbol} / {pair.quoteToken.symbol}
        </h3>
        <p className="text-sm text-gray-400">24 Hour Price Chart</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <XAxis 
            dataKey="time" 
            stroke="#9CA3AF"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis 
            stroke="#9CA3AF"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value.toFixed(parseFloat(pair.priceUsd) < 0.01 ? 6 : 2)}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1F2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value: number) => [
              `$${value.toFixed(parseFloat(pair.priceUsd) < 0.01 ? 8 : 4)}`,
              'Price'
            ]}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke={isPositive ? '#10B981' : '#EF4444'}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-4 gap-4 mt-6 pt-4 border-t border-gray-800">
        <div>
          <p className="text-xs text-gray-400 mb-1">5m</p>
          <p className={`text-sm font-semibold ${
            (pair.priceChange?.m5 || 0) >= 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {(pair.priceChange?.m5 || 0) >= 0 ? '+' : ''}{(pair.priceChange?.m5 || 0).toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">1h</p>
          <p className={`text-sm font-semibold ${
            (pair.priceChange?.h1 || 0) >= 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {(pair.priceChange?.h1 || 0) >= 0 ? '+' : ''}{(pair.priceChange?.h1 || 0).toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">6h</p>
          <p className={`text-sm font-semibold ${
            (pair.priceChange?.h6 || 0) >= 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {(pair.priceChange?.h6 || 0) >= 0 ? '+' : ''}{(pair.priceChange?.h6 || 0).toFixed(2)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400 mb-1">24h</p>
          <p className={`text-sm font-semibold ${
            (pair.priceChange?.h24 || 0) >= 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {(pair.priceChange?.h24 || 0) >= 0 ? '+' : ''}{(pair.priceChange?.h24 || 0).toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  );
}
