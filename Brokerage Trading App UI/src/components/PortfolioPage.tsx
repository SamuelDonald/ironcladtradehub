import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Eye, 
  EyeOff, 
  Plus, 
  Minus, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Star
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

// Mock data for the portfolio
const mockWatchlist = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 175.23, change: 2.45, changePercent: 1.42, icon: '📱' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.87, change: -5.23, changePercent: -2.06, icon: '🚗' },
  { symbol: 'BTC', name: 'Bitcoin', price: 43250.00, change: 1250.50, changePercent: 2.98, icon: '₿' },
  { symbol: 'EURUSD', name: 'EUR/USD', price: 1.0875, change: -0.0023, changePercent: -0.21, icon: '💱' },
];

const mockHoldings = [
  { symbol: 'AAPL', name: 'Apple Inc.', quantity: 50, avgPrice: 165.20, currentPrice: 175.23, icon: '📱' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', quantity: 25, avgPrice: 142.50, currentPrice: 148.75, icon: '🔍' },
  { symbol: 'BTC', name: 'Bitcoin', quantity: 0.5, avgPrice: 40000, currentPrice: 43250, icon: '₿' },
];

const mockActivity = [
  { type: 'buy', asset: 'AAPL', amount: '$2,500', time: '2 hours ago', icon: ArrowUpRight },
  { type: 'deposit', asset: 'Bank Transfer', amount: '$5,000', time: '1 day ago', icon: Plus },
  { type: 'sell', asset: 'TSLA', amount: '$1,200', time: '2 days ago', icon: ArrowDownRight },
  { type: 'withdraw', asset: 'PayPal', amount: '$800', time: '3 days ago', icon: Minus },
  { type: 'buy', asset: 'BTC', amount: '$3,000', time: '5 days ago', icon: ArrowUpRight },
];

export function PortfolioPage() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const totalBalance = 127450.83;
  const dailyChange = 2847.62;
  const dailyChangePercent = 2.29;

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

  return (
    <motion.div 
      className="p-4 pb-8 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Account Balance Card */}
      <motion.div variants={cardVariants}>
        <Card className="bg-gradient-to-br from-blue-600 to-purple-700 text-white border-0">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-blue-100 text-sm">Total Portfolio Value</p>
                <div className="flex items-center gap-2 mt-1">
                  {balanceVisible ? (
                    <h1 className="text-3xl font-bold">${totalBalance.toLocaleString()}</h1>
                  ) : (
                    <h1 className="text-3xl font-bold">••••••</h1>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setBalanceVisible(!balanceVisible)}
                    className="text-white hover:bg-white/20"
                  >
                    {balanceVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                  </Button>
                </div>
              </div>
              <DollarSign size={32} className="text-blue-200" />
            </div>
            
            <div className="flex items-center gap-2">
              {dailyChange > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span className="text-sm">
                {dailyChange > 0 ? '+' : ''}${dailyChange.toLocaleString()} ({dailyChangePercent > 0 ? '+' : ''}{dailyChangePercent}%) today
              </span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Action Buttons */}
      <motion.div variants={cardVariants}>
        <div className="flex gap-3">
          <Button 
            variant="default" 
            className="flex-1" 
            size="lg"
            onClick={() => {
              // Navigate to wallet deposits
              window.dispatchEvent(new CustomEvent('navigate-to-wallet-deposits'));
            }}
          >
            <Plus size={16} className="mr-2" />
            Deposit
          </Button>
          <Button 
            variant="outline" 
            className="flex-1" 
            size="lg"
            onClick={() => {
              // Navigate to wallet withdrawals
              window.dispatchEvent(new CustomEvent('navigate-to-wallet-withdrawals'));
            }}
          >
            <Minus size={16} className="mr-2" />
            Withdraw
          </Button>
        </div>
      </motion.div>

      {/* Watchlist Section */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Star size={20} />
              Watchlist
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockWatchlist.map((asset, index) => (
              <motion.div
                key={asset.symbol}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-lg">
                    {asset.icon}
                  </div>
                  <div>
                    <p className="font-medium">{asset.symbol}</p>
                    <p className="text-sm text-muted-foreground">{asset.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">${asset.price.toLocaleString()}</p>
                  <div className="flex items-center gap-1">
                    {asset.change > 0 ? (
                      <TrendingUp size={12} className="text-green-500" />
                    ) : (
                      <TrendingDown size={12} className="text-red-500" />
                    )}
                    <span className={`text-sm ${asset.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {asset.changePercent > 0 ? '+' : ''}{asset.changePercent}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Current Holdings */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>Current Holdings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockHoldings.map((holding) => {
              const marketValue = holding.quantity * holding.currentPrice;
              const costBasis = holding.quantity * holding.avgPrice;
              const unrealizedPL = marketValue - costBasis;
              const unrealizedPLPercent = ((unrealizedPL / costBasis) * 100);

              return (
                <motion.div
                  key={holding.symbol}
                  className="p-3 rounded-lg border bg-muted/20"
                  whileHover={{ scale: 1.01 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        {holding.icon}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{holding.symbol}</p>
                        <p className="text-xs text-muted-foreground">{holding.quantity} shares</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-sm">${marketValue.toLocaleString()}</p>
                      <div className="flex items-center gap-1">
                        <span className={`text-xs ${unrealizedPL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {unrealizedPL >= 0 ? '+' : ''}${unrealizedPL.toFixed(2)} ({unrealizedPLPercent >= 0 ? '+' : ''}{unrealizedPLPercent.toFixed(1)}%)
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <Activity size={20} />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex items-center gap-3 p-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'buy' || activity.type === 'deposit' 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-red-100 text-red-600'
                    }`}>
                      <Icon size={14} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium capitalize">{activity.type} {activity.asset}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                    <p className="text-sm font-medium">{activity.amount}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}