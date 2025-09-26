import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Search,
  Filter,
  BarChart3,
  Star
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

// Mock market data
const mockStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 175.23, change: 2.45, changePercent: 1.42, volume: '45.2M', marketCap: '2.8T' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 384.52, change: -1.87, changePercent: -0.48, volume: '28.1M', marketCap: '2.9T' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 148.75, change: 3.21, changePercent: 2.20, volume: '31.5M', marketCap: '1.8T' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.87, change: -5.23, changePercent: -2.06, volume: '52.8M', marketCap: '790B' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.28, change: 12.45, changePercent: 1.44, volume: '38.7M', marketCap: '2.2T' },
];

const mockCrypto = [
  { symbol: 'BTC', name: 'Bitcoin', price: 43250.00, change: 1250.50, changePercent: 2.98, volume: '$28.5B', marketCap: '$850B' },
  { symbol: 'ETH', name: 'Ethereum', price: 2685.75, change: -45.23, changePercent: -1.66, volume: '$15.2B', marketCap: '$323B' },
  { symbol: 'ADA', name: 'Cardano', price: 0.6234, change: 0.0123, changePercent: 2.01, volume: '$1.2B', marketCap: '$22B' },
  { symbol: 'SOL', name: 'Solana', price: 98.45, change: 4.87, changePercent: 5.20, volume: '$2.8B', marketCap: '$42B' },
];

const mockForex = [
  { symbol: 'EURUSD', name: 'EUR/USD', price: 1.0875, change: -0.0023, changePercent: -0.21, volume: '$1.2T', spread: '0.8' },
  { symbol: 'GBPUSD', name: 'GBP/USD', price: 1.2654, change: 0.0087, changePercent: 0.69, volume: '$850B', spread: '1.2' },
  { symbol: 'USDJPY', name: 'USD/JPY', price: 149.87, change: 0.45, changePercent: 0.30, volume: '$950B', spread: '0.9' },
  { symbol: 'AUDUSD', name: 'AUD/USD', price: 0.6587, change: -0.0034, changePercent: -0.51, volume: '$420B', spread: '1.1' },
];

// Mock chart data
const mockChartData = [
  { time: '9:00', price: 172.5 },
  { time: '10:00', price: 173.2 },
  { time: '11:00', price: 172.8 },
  { time: '12:00', price: 174.1 },
  { time: '13:00', price: 175.3 },
  { time: '14:00', price: 174.9 },
  { time: '15:00', price: 175.2 },
];

export function MarketPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [watchlist, setWatchlist] = useState<string[]>(['AAPL', 'BTC']);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const toggleWatchlist = (symbol: string) => {
    setWatchlist(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const AssetCard = ({ asset, type }: { asset: any, type: string }) => (
    <motion.div
      className="p-4 border rounded-lg bg-card hover:shadow-md transition-shadow cursor-pointer"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <span className="font-bold text-sm">{asset.symbol}</span>
          </div>
          <div>
            <p className="font-medium">{asset.symbol}</p>
            <p className="text-sm text-muted-foreground">{asset.name}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            toggleWatchlist(asset.symbol);
          }}
          className={watchlist.includes(asset.symbol) ? 'text-yellow-500' : 'text-muted-foreground'}
        >
          <Star size={16} fill={watchlist.includes(asset.symbol) ? 'currentColor' : 'none'} />
        </Button>
      </div>

      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-lg font-bold">${asset.price.toLocaleString()}</p>
          <div className="flex items-center gap-1">
            {asset.change > 0 ? (
              <TrendingUp size={12} className="text-green-500" />
            ) : (
              <TrendingDown size={12} className="text-red-500" />
            )}
            <span className={`text-sm ${asset.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
              {asset.change > 0 ? '+' : ''}${Math.abs(asset.change).toFixed(2)} ({asset.changePercent > 0 ? '+' : ''}{asset.changePercent}%)
            </span>
          </div>
        </div>
        <BarChart3 size={20} className="text-muted-foreground" />
      </div>

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Vol: {asset.volume}</span>
        <span>Cap: {asset.marketCap || asset.spread}</span>
      </div>

      {/* Mini Chart */}
      <div className="mt-3 h-12">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockChartData}>
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke={asset.change > 0 ? '#22c55e' : '#ef4444'} 
              strokeWidth={1.5}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );

  return (
    <motion.div 
      className="p-4 pb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={cardVariants} className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Markets</h1>
          <Button variant="outline" size="sm">
            <Filter size={16} className="mr-2" />
            Filter
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </motion.div>

      {/* Market Overview */}
      <motion.div variants={cardVariants} className="mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Market Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">+2.3%</p>
                <p className="text-sm text-muted-foreground">S&P 500</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-500">+1.8%</p>
                <p className="text-sm text-muted-foreground">NASDAQ</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-500">-0.5%</p>
                <p className="text-sm text-muted-foreground">DOW</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Market Tabs */}
      <motion.div variants={cardVariants}>
        <Tabs defaultValue="stocks" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="stocks">Stocks</TabsTrigger>
            <TabsTrigger value="crypto">Crypto</TabsTrigger>
            <TabsTrigger value="forex">Forex</TabsTrigger>
          </TabsList>

          <TabsContent value="stocks" className="space-y-4">
            {mockStocks.map((stock, index) => (
              <motion.div
                key={stock.symbol}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <AssetCard asset={stock} type="stock" />
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="crypto" className="space-y-4">
            {mockCrypto.map((crypto, index) => (
              <motion.div
                key={crypto.symbol}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <AssetCard asset={crypto} type="crypto" />
              </motion.div>
            ))}
          </TabsContent>

          <TabsContent value="forex" className="space-y-4">
            {mockForex.map((forex, index) => (
              <motion.div
                key={forex.symbol}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <AssetCard asset={forex} type="forex" />
              </motion.div>
            ))}
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}