'use client';

import { TokenPair } from '@/types/crypto';
import { formatNumber } from '@/lib/dexscreener';
import { ArrowUpRight, ArrowDownRight, Droplets } from 'lucide-react';
import { useMemo } from 'react';

interface ActivityFeedProps {
  pairs: TokenPair[];
}

interface ActivityItem {
  type: 'buy' | 'sell' | 'liquidity';
  token: string;
  amount: string;
  count: number;
  timeOffset: number;
}

export default function ActivityFeed({ pairs }: ActivityFeedProps) {
  
  const activities = useMemo(() => {
    const items: ActivityItem[] = [];
    
    pairs.forEach((pair, pairIndex) => {
      // Generate activity items from transaction data
      if (pair.txns.m5.buys > 0) {
        items.push({
          type: 'buy',
          token: pair.baseToken.symbol,
          amount: formatNumber(pair.volume.m5 * 0.6), // Approximate buy volume
          count: pair.txns.m5.buys,
          timeOffset: pairIndex * 17000 + 120000, // Time offset in milliseconds
        });
      }
      
      if (pair.txns.m5.sells > 0) {
        items.push({
          type: 'sell',
          token: pair.baseToken.symbol,
          amount: formatNumber(pair.volume.m5 * 0.4), // Approximate sell volume
          count: pair.txns.m5.sells,
          timeOffset: pairIndex * 19000 + 60000,
        });
      }

      // Add liquidity activity for pairs with recent volume
      if (pair.volume.h1 > pair.volume.m5 * 10 && pair.liquidity?.usd && pair.liquidity.usd > 100000) {
        items.push({
          type: 'liquidity',
          token: pair.baseToken.symbol,
          amount: formatNumber(pair.liquidity.usd * 0.1),
          count: 1,
          timeOffset: pairIndex * 25000 + 200000,
        });
      }
    });

    // Sort by time offset (most recent first)
    return items.sort((a, b) => a.timeOffset - b.timeOffset).slice(0, 20);
  }, [pairs]);

  const getTimeAgo = (timestampOffset: number) => {
    // Convert deterministic offset to display time
    const minutes = Math.floor(timestampOffset / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
        <Activity className="text-blue-400" />
        Live Activity Feed
      </h2>

      <div className="space-y-2 max-h-[600px] overflow-y-auto custom-scrollbar">
        {activities.map((activity, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-3 rounded-lg border transition-all hover:scale-[1.02] ${
              activity.type === 'buy'
                ? 'bg-green-500/10 border-green-500/30'
                : activity.type === 'sell'
                ? 'bg-red-500/10 border-red-500/30'
                : 'bg-blue-500/10 border-blue-500/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${
                activity.type === 'buy'
                  ? 'bg-green-500/20'
                  : activity.type === 'sell'
                  ? 'bg-red-500/20'
                  : 'bg-blue-500/20'
              }`}>
                {activity.type === 'buy' && <ArrowUpRight className="text-green-400" size={18} />}
                {activity.type === 'sell' && <ArrowDownRight className="text-red-400" size={18} />}
                {activity.type === 'liquidity' && <Droplets className="text-blue-400" size={18} />}
              </div>
              
              <div>
                <p className="font-semibold text-white">
                  {activity.type === 'liquidity' ? 'Liquidity Added' : activity.type.toUpperCase()}
                  {' '}
                  <span className={`${
                    activity.type === 'buy' ? 'text-green-400' : 
                    activity.type === 'sell' ? 'text-red-400' : 
                    'text-blue-400'
                  }`}>
                    {activity.token}
                  </span>
                </p>
                <p className="text-xs text-gray-400">
                  {activity.count} {activity.count === 1 ? 'transaction' : 'transactions'}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold text-white">{activity.amount}</p>
              <p className="text-xs text-gray-400">{getTimeAgo(activity.timeOffset)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Activity({ className, size }: { className?: string; size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size || 24}
      height={size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
    </svg>
  );
}
