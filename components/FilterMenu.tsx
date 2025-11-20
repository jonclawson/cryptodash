'use client';

import { useState, useEffect } from 'react';
import { Filter, X } from 'lucide-react';

interface FilterMenuProps {
  onFilterChange: (tokens: string[], chains: string[]) => void;
}

interface TokenProfile {
  tokenAddress: string;
  chainId: string;
  icon?: string;
  description?: string;
  links?: any[];
  url?: string;
}

export default function FilterMenu({ onFilterChange }: FilterMenuProps) {
  const [showMenu, setShowMenu] = useState(false);
  const [tokenProfiles, setTokenProfiles] = useState<TokenProfile[]>([]);
  const [selectedTokens, setSelectedTokens] = useState<string[]>([]);
  const [selectedChains, setSelectedChains] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Available chains (popular ones)
  const availableChains = [
    'ethereum',
    'solana',
    'base',
    'bsc',
    'polygon',
    'arbitrum',
    'optimism',
    'avalanche',
  ];

  useEffect(() => {
    fetchTokenProfiles();
  }, []);

  const fetchTokenProfiles = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://api.dexscreener.com/token-profiles/latest/v1');
      const data = await response.json();
      setTokenProfiles(data || []);
    } catch (error) {
      console.error('Error fetching token profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleToken = (tokenAddress: string) => {
    const newTokens = selectedTokens.includes(tokenAddress)
      ? selectedTokens.filter(t => t !== tokenAddress)
      : [...selectedTokens, tokenAddress];
    setSelectedTokens(newTokens);
  };

  const toggleChain = (chain: string) => {
    const newChains = selectedChains.includes(chain)
      ? selectedChains.filter(c => c !== chain)
      : [...selectedChains, chain];
    setSelectedChains(newChains);
  };

  const applyFilters = () => {
    onFilterChange(selectedTokens, selectedChains);
    setShowMenu(false);
  };

  const clearFilters = () => {
    setSelectedTokens([]);
    setSelectedChains([]);
    onFilterChange([], []);
  };

  // Get unique token symbols from profiles
  const uniqueTokens = Array.from(
    new Map(
      tokenProfiles.map(profile => [
        profile.tokenAddress,
        profile
      ])
    ).values()
  ).slice(0, 50); // Limit to 50 tokens

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-all border border-gray-700"
      >
        <Filter size={18} />
        Filter
        {(selectedTokens.length > 0 || selectedChains.length > 0) && (
          <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full">
            {selectedTokens.length + selectedChains.length}
          </span>
        )}
      </button>

      {showMenu && (
        <div className="absolute top-full right-0 mt-2 w-[600px] bg-gray-900 border border-gray-800 rounded-xl shadow-2xl z-50 max-h-[600px] overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <h3 className="text-lg font-bold text-white">Filter Tokens & Chains</h3>
            <button
              onClick={() => setShowMenu(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Chains Section */}
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-3">Chains</h4>
              <div className="grid grid-cols-4 gap-2">
                {availableChains.map((chain) => (
                  <button
                    key={chain}
                    onClick={() => toggleChain(chain)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                      selectedChains.includes(chain)
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {chain}
                  </button>
                ))}
              </div>
            </div>

            {/* Tokens Section */}
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-3">
                Token Profiles {loading && '(Loading...)'}
              </h4>
              <div className="grid grid-cols-6 gap-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                {uniqueTokens.map((profile) => (
                  <button
                    key={profile.tokenAddress}
                    onClick={() => toggleToken(profile.tokenAddress)}
                    title={profile.description || profile.tokenAddress}
                    className={`relative p-2 rounded-lg transition-all group ${
                      selectedTokens.includes(profile.tokenAddress)
                        ? 'bg-blue-500 ring-2 ring-blue-400'
                        : 'bg-gray-800 hover:bg-gray-700'
                    }`}
                  >
                    {profile.icon ? (
                      <img 
                        src={profile.icon} 
                        alt={profile.description || 'Token'} 
                        className="w-16 h-16 rounded-lg object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          const parent = e.currentTarget.parentElement;
                          if (parent) {
                            parent.innerHTML = '<div class="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center text-gray-500 text-xs">No Icon</div>';
                          }
                        }}
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-700 rounded-lg flex items-center justify-center text-gray-500 text-xs">
                        No Icon
                      </div>
                    )}
                    {selectedTokens.includes(profile.tokenAddress) && (
                      <div className="absolute top-1 right-1 bg-blue-400 rounded-full w-4 h-4 flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
              {uniqueTokens.length === 0 && !loading && (
                <p className="text-gray-500 text-sm">No token profiles available</p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center gap-3 p-4 border-t border-gray-800">
            <button
              onClick={clearFilters}
              className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-all"
            >
              Clear All
            </button>
            <button
              onClick={applyFilters}
              className="flex-1 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all font-semibold"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
