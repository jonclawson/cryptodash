# CryptoDash - Live Crypto Community Dashboard

A real-time cryptocurrency dashboard featuring live prices, interactive charts, and on-chain activity feeds.

## Features

- **Live Crypto Data**: Real-time price tracking, volume, and key metrics for trending tokens
- **Interactive Charts**: 24-hour price history with Recharts visualization
- **On-Chain Activity Feed**: Live transaction monitoring (buys, sells, liquidity adds)
- **Dynamic Filtering**: Filter by tokens and chains with icon-based selection
- **Colorful UI**: Vibrant gradient cards with responsive design
- **Auto-Refresh**: Automatic data updates every 30 seconds
- **Mobile Responsive**: Optimized for all screen sizes

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **API**: DexScreener (Free tier)
- **Deployment**: Vercel-ready

## Installation & Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Data Source

This project uses the [DexScreener API](https://docs.dexscreener.com/api/reference) which provides:
- Real-time DEX token prices
- Trading volume and liquidity data
- Transaction counts (buys/sells)
- Multi-chain support (Ethereum, Solana, Base, BSC, Polygon, Arbitrum, Optimism, Avalanche)
- Token profiles for trending tokens

**Note**: The free API has rate limits. For production use, consider implementing caching.

## Features Breakdown

### Coin Cards
- Live price updates
- 24h price change indicators
- Volume and liquidity metrics
- Buy/sell transaction counts
- Market cap display
- Color-coded by token (6 gradient schemes)
- Click to view detailed chart

### Activity Feed
- Real-time transaction stream
- Buy/Sell/Liquidity events
- Time-stamped activities
- Scrollable feed with custom styling
- Color-coded transaction types

### Price Charts
- 24-hour price history
- Interactive tooltips
- Multiple timeframe stats (5m, 1h, 6h, 24h)
- Color-coded trends (green/red)
- Responsive sizing

### Filter Menu
- Token selection with icons (64x64)
- Multi-chain filtering
- Dynamic token profiles from API
- Visual selection indicators
- Dropdown modal interface

## Project Structure

```
cryptodash/
├── app/
│   ├── page.tsx          # Main dashboard page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── CoinCard.tsx      # Token display card
│   ├── ActivityFeed.tsx  # Transaction feed
│   ├── PriceChart.tsx    # Chart component
│   └── FilterMenu.tsx    # Filter interface
├── lib/
│   └── dexscreener.ts    # API integration
├── types/
│   └── crypto.ts         # TypeScript types
└── package.json
```

## API Integration

**DexScreener API Functions** (`lib/dexscreener.ts`):
- `getTopPairs(chain)` - Fetch top pairs by volume for a chain
- `getPairsByTokens(tokens)` - Get specific token data
- `getTrendingPairs()` - Fetch trending tokens from API profiles
- `getTokenProfiles()` - Fetch token metadata
- `searchPairsByFilters(tokens, chains)` - Dynamic search by filters
- Helper functions: `formatNumber()`, `formatPercentage()`

## Deployment

### Quick Deploy to Vercel (Recommended)

**Option 1: GitHub Integration**

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit - CryptoDash"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/cryptodash.git
   git push -u origin main
   ```

2. Deploy on Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js and configure everything
   - Click "Deploy"
   - Your app will be live in ~2 minutes

**Option 2: Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Alternative Deployment Options

**Netlify**
- Build command: `npm run build`
- Publish directory: `.next`
- Install command: `npm install`

**Railway**
- Connect your GitHub repo
- Railway auto-detects Next.js
- Deploy with one click

**Docker (Self-hosted)**

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t cryptodash .
docker run -p 3000:3000 cryptodash
```

## Environment Variables (Optional)

Currently uses public DexScreener API (no keys required). To add API keys later:

1. Create `.env.local`:
   ```
   NEXT_PUBLIC_API_KEY=your_key_here
   ```

2. Add to Vercel:
   - Project Settings → Environment Variables
   - Add your variables
   - Redeploy

## Post-Deployment Checklist

- Test all features on live URL
- Verify data is loading correctly
- Check mobile responsiveness
- Test auto-refresh functionality
- Monitor API rate limits
- Set up custom domain (optional)

## Performance Tips

1. **Enable Vercel Analytics**:
   - Add `@vercel/analytics` package
   - Get insights on real user performance

2. **Monitor API Usage**:
   - DexScreener has rate limits on free tier
   - Consider caching responses for better performance

3. **Optimize Images**:
   - Token logos use Next.js Image component where applicable

## Custom Domain Setup (Vercel)

1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed
5. SSL certificate is automatic

## Design Highlights

### Color System
- Purple/Pink → Dynamic, energetic
- Blue/Cyan → Trust, stability
- Green/Emerald → Growth, profit
- Orange/Red → Hot, trending
- Yellow/Orange → Attention
- Pink/Rose → Community

### Responsive Breakpoints
- Mobile: Full-width cards
- Tablet: 2-column grid
- Desktop: 3-column layout with sidebar

### Visual Effects
- Gradient backgrounds
- Card hover scale (105%)
- Backdrop blur effects
- Custom scrollbars
- Smooth transitions (200ms)

## Metrics Displayed Per Token

1. Current price (USD)
2. 24h price change (%)
3. 24h trading volume
4. Total liquidity
5. Market capitalization
6. Buy transaction count
7. Sell transaction count
8. 5m, 1h, 6h price changes

## Future Enhancements

- [ ] Token search functionality
- [ ] Watchlist/favorites with persistence
- [ ] Price alerts and notifications
- [ ] More chain support expansion
- [ ] Portfolio tracking capabilities
- [ ] Historical data comparison tools
- [ ] Dark/light theme toggle
- [ ] Social sentiment integration

## Troubleshooting

**Build fails on Vercel:**
- Check that all dependencies are in `package.json`
- Ensure no TypeScript errors locally
- Review build logs for specific errors

**API not working:**
- DexScreener API is free and public (no key needed)
- Check if you hit rate limits (30 requests/minute)
- Verify network connectivity

**Slow loading:**
- Increase auto-refresh interval (currently 30s)
- Add loading states for better UX
- Consider implementing request caching

## Support

For issues or questions:
- Check Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- DexScreener API: [docs.dexscreener.com](https://docs.dexscreener.com)
- Vercel support: [vercel.com/support](https://vercel.com/support)

## License

MIT License - feel free to use this project for learning or production!

---

Built using Next.js and DexScreener API
