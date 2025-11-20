import axios from 'axios';
import { CryptoData, TokenPair } from '@/types/crypto';

const BASE_URL = 'https://api.dexscreener.com/latest/dex';

export async function getTopPairs(chain: string = 'ethereum'): Promise<TokenPair[]> {
  try {
    const response = await axios.get(`${BASE_URL}/search?q=${chain}`);
    const data: CryptoData = response.data;
    
    // Filter and sort by volume
    const filteredPairs = data.pairs
      .filter(pair => pair?.volume?.h24 > 0 && pair?.liquidity?.usd > 10000)
      .sort((a, b) => b.volume.h24 - a.volume.h24)
      .slice(0, 20);
    
    return filteredPairs;
  } catch (error) {
    console.error('Error fetching pairs:', error);
    return [];
  }
}

export async function getPairsByTokens(tokens: string[]): Promise<TokenPair[]> {
  try {
    const allPairs: TokenPair[] = [];
    
    for (const token of tokens) {
      const response = await axios.get(`${BASE_URL}/search?q=${token}`);
      const data: CryptoData = response.data;
      
      if (data.pairs && data.pairs.length > 0) {
        // Get the highest liquidity pair for each token
        const bestPair = data.pairs
          .filter(pair => pair?.liquidity?.usd && pair.liquidity.usd > 1000)
          .sort((a, b) => (b?.liquidity?.usd || 0) - (a?.liquidity?.usd || 0))[0];
        
        if (bestPair) {
          allPairs.push(bestPair);
        }
      }
    }
    
    return allPairs;
  } catch (error) {
    console.error('Error fetching token pairs:', error);
    return [];
  }
}

export async function getTokenProfiles() {
  try {
    const response = await axios.get('https://api.dexscreener.com/token-profiles/latest/v1');
    return response.data;
  } catch (error) {
    console.error('Error fetching token profiles:', error);
    return [];
  }
}

export async function getTrendingPairs(): Promise<TokenPair[]> {
  try {
    // Get token profiles which represent trending/featured tokens
    const profiles = await getTokenProfiles();
    
    if (!profiles || profiles.length === 0) {
      // Fallback to popular chains
      return await searchPairsByFilters([], ['ethereum', 'solana', 'base']);
    }
    
    // Extract unique token addresses from profiles
    const tokenAddresses = profiles
      .slice(0, 20) // Get top 20 profiles
      .map((profile: { tokenAddress: string }) => profile.tokenAddress);
    
    const allPairs: TokenPair[] = [];
    
    // Search for each token address
    for (const tokenAddress of tokenAddresses) {
      const response = await axios.get(`${BASE_URL}/tokens/${tokenAddress}`);
      const data = response.data;
      
      if (data.pairs && data.pairs.length > 0) {
        // Get the best pair for this token (highest liquidity)
        const bestPair = data.pairs
          .filter((pair: TokenPair) => pair?.liquidity?.usd && pair.liquidity.usd > 1000)
          .sort((a: TokenPair, b: TokenPair) => (b?.liquidity?.usd || 0) - (a?.liquidity?.usd || 0))[0];
        
        if (bestPair) {
          allPairs.push(bestPair);
        }
      }
    }
    
    // Sort by volume and return top results
    return allPairs
      .sort((a, b) => (b.volume?.h24 || 0) - (a.volume?.h24 || 0))
      .slice(0, 12);
  } catch (error) {
    console.error('Error fetching trending pairs:', error);
    return [];
  }
}

export async function searchPairsByFilters(
  selectedTokens: string[],
  selectedChains: string[]
): Promise<TokenPair[]> {
  try {
    const allPairs: TokenPair[] = [];
    
    // If specific tokens selected, search by tokens
    if (selectedTokens.length > 0) {
      for (const token of selectedTokens) {
        const response = await axios.get(`${BASE_URL}/search?q=${token}`);
        const data: CryptoData = response.data;
        
        if (data.pairs && data.pairs.length > 0) {
          const filtered = data.pairs
            .filter(pair => {
              // If chains selected, filter by chain
              if (selectedChains.length > 0) {
                return selectedChains.includes(pair.chainId) && 
                       pair?.liquidity?.usd && pair.liquidity.usd > 1000;
              }
              return pair?.liquidity?.usd && pair.liquidity.usd > 1000;
            })
            .sort((a, b) => (b?.liquidity?.usd || 0) - (a?.liquidity?.usd || 0));
          
          if (filtered.length > 0) {
            allPairs.push(filtered[0]); // Best pair for this token
          }
        }
      }
    } 
    // If only chains selected, get top pairs from those chains
    else if (selectedChains.length > 0) {
      for (const chain of selectedChains) {
        const response = await axios.get(`${BASE_URL}/search?q=${chain}`);
        const data: CryptoData = response.data;
        
        if (data.pairs && data.pairs.length > 0) {
          const filtered = data.pairs
            // .filter(pair => 
            //   pair?.volume?.h24 > 50000 && 
            //   pair?.liquidity?.usd > 25000
            // )
            .sort((a, b) => b.volume.h24 - a.volume.h24)
            // .slice(0, 5); // Top 5 from each chain
          
          allPairs.push(...filtered);
        }
      }
    }
    console.log('Filtered pairs:', allPairs);
    return allPairs //.slice(0, 20); // Max 20 results
  } catch (error) {
    console.error('Error searching pairs:', error);
    return [];
  }
}

export function formatNumber(num: number | undefined): string {
  if (!num || isNaN(num)) return '$0.00';
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

export function formatPercentage(num: number | undefined): string {
  if (num === undefined || num === null || isNaN(num)) return '0.00%';
  return `${num > 0 ? '+' : ''}${num.toFixed(2)}%`;
}
