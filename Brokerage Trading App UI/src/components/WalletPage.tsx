import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet,
  Plus,
  Minus,
  DollarSign,
  TrendingUp,
  CreditCard,
  QrCode,
  Copy,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';

// Mock wallet data
const cashBalance = 12750.45;
const investedAmount = 8500.30;
const freeMargin = cashBalance - investedAmount;

const mockTransactions = [
  { id: '1', type: 'deposit', method: 'Bank Transfer', amount: 5000, status: 'completed', date: '2024-01-15', fee: 0 },
  { id: '2', type: 'withdraw', method: 'PayPal', amount: 1200, status: 'pending', date: '2024-01-14', fee: 2.50 },
  { id: '3', type: 'deposit', method: 'Bitcoin', amount: 3000, status: 'completed', date: '2024-01-12', fee: 15.00 },
  { id: '4', type: 'withdraw', method: 'Bank Transfer', amount: 800, status: 'completed', date: '2024-01-10', fee: 0 },
];

const cryptoAddresses = {
  BTC: 'bc1qzqmxyf6uxmtgce6jn6weefre4h8h6udm9dzu6a',
  SOL: 'AXz6WH3MTERUNfmrTSFBCKganuPf1Jg4FJGMUk5Y5PKr',
  USDT: '0xb8a0BaC9FdF3ef67BDA63638310255508Db3a12A'
};

export function WalletPage() {
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('deposit');

  // Listen for tab change events from App navigation
  useEffect(() => {
    const handleTabChange = (event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.detail) {
        setActiveTab(customEvent.detail);
      }
    };

    window.addEventListener('set-wallet-tab', handleTabChange);
    return () => window.removeEventListener('set-wallet-tab', handleTabChange);
  }, []);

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

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Address copied to clipboard');
  };

  return (
    <motion.div 
      className="p-4 pb-8 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Wallet Balance Cards */}
      <motion.div variants={cardVariants}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Cash Balance */}
          <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-blue-100 text-sm">Cash Balance</p>
                <DollarSign size={20} className="text-blue-200" />
              </div>
              <h2 className="text-2xl font-bold">${cashBalance.toLocaleString()}</h2>
              <p className="text-blue-100 text-xs mt-1">Available for trading</p>
            </CardContent>
          </Card>

          {/* Invested Amount */}
          <Card className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-emerald-100 text-sm">Invested Amount</p>
                <TrendingUp size={20} className="text-emerald-200" />
              </div>
              <h2 className="text-2xl font-bold">${investedAmount.toLocaleString()}</h2>
              <p className="text-emerald-100 text-xs mt-1">Currently in positions</p>
            </CardContent>
          </Card>

          {/* Free Margin */}
          <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-white border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-purple-100 text-sm">Free Margin</p>
                <Wallet size={20} className="text-purple-200" />
              </div>
              <h2 className="text-2xl font-bold">${freeMargin.toLocaleString()}</h2>
              <p className="text-purple-100 text-xs mt-1">Available to invest</p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Funding & Withdrawals */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Funding & Withdrawals</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="deposit">Deposit Methods</TabsTrigger>
                <TabsTrigger value="withdraw">Withdraw Options</TabsTrigger>
              </TabsList>

              <TabsContent value="deposit" className="space-y-4 mt-4">
                {/* Bank Transfer */}
                <motion.div 
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <CreditCard size={20} className="text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">Bank Transfer</h3>
                      <p className="text-sm text-muted-foreground">ACH transfer • No fees • 1-3 business days</p>
                    </div>
                    <ArrowUpRight size={16} className="text-muted-foreground" />
                  </div>
                </motion.div>

                {/* PayPal */}
                <motion.div 
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">PP</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">PayPal</h3>
                      <p className="text-sm text-muted-foreground">Instant transfer • 2.9% fee</p>
                    </div>
                    <ArrowUpRight size={16} className="text-muted-foreground" />
                  </div>
                </motion.div>

                {/* Crypto Deposits */}
                {Object.entries(cryptoAddresses).map(([symbol, address]) => (
                  <motion.div 
                    key={symbol}
                    className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedCrypto(selectedCrypto === symbol ? null : symbol)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                        <span className="text-orange-600 font-bold text-sm">{symbol}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{symbol === 'BTC' ? 'Bitcoin' : symbol === 'SOL' ? 'Solana' : 'Tether (USDT)'}</h3>
                        <p className="text-sm text-muted-foreground">
                          Crypto deposit • Network fees apply • {symbol === 'BTC' ? '1-6 confirmations' : symbol === 'SOL' ? 'Instant' : 'ERC20 Network'}
                        </p>
                      </div>
                      <QrCode size={16} className="text-muted-foreground" />
                    </div>

                    <AnimatePresence>
                      {selectedCrypto === symbol && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <Separator className="my-4" />
                          <div className="space-y-4">
                            <div>
                              <Label className="text-sm font-medium">Deposit Address</Label>
                              <div className="flex items-center gap-2 mt-1">
                                <Input value={address} readOnly className="text-xs" />
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    copyToClipboard(address);
                                  }}
                                >
                                  <Copy size={14} />
                                </Button>
                              </div>
                            </div>
                            
                            <div className="flex justify-center p-4 bg-muted rounded-lg">
                              <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center border">
                                <QrCode size={64} className="text-muted-foreground" />
                              </div>
                            </div>
                            
                            <div className="text-xs text-muted-foreground space-y-1">
                              <p>• Send only {symbol} to this address</p>
                              <p>• Minimum deposit: {symbol === 'BTC' ? '0.001 BTC' : symbol === 'SOL' ? '0.1 SOL' : '10 USDT'}</p>
                              <p>• Deposits appear after network confirmation</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </TabsContent>

              <TabsContent value="withdraw" className="space-y-4 mt-4">
                {/* Bank Withdrawal */}
                <motion.div 
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toast.success('Bank withdrawal initiated')}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CreditCard size={20} className="text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">Bank Transfer</h3>
                      <p className="text-sm text-muted-foreground">ACH withdrawal • No fees • 1-3 business days</p>
                      <div className="mt-2 text-xs text-muted-foreground">
                        Available: ${freeMargin.toLocaleString()}
                      </div>
                    </div>
                    <ArrowDownRight size={16} className="text-muted-foreground" />
                  </div>
                </motion.div>

                {/* PayPal Withdrawal */}
                <motion.div 
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toast.success('PayPal withdrawal initiated')}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">PP</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">PayPal</h3>
                      <p className="text-sm text-muted-foreground">Instant withdrawal • $2.50 fee</p>
                      <div className="mt-2 text-xs text-muted-foreground">
                        Available: ${freeMargin.toLocaleString()}
                      </div>
                    </div>
                    <ArrowDownRight size={16} className="text-muted-foreground" />
                  </div>
                </motion.div>

                {/* Crypto Withdrawals */}
                {Object.entries(cryptoAddresses).map(([symbol, address]) => (
                  <motion.div 
                    key={`withdraw-${symbol}`}
                    className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toast.success(`${symbol} withdrawal initiated`)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                        <span className="text-orange-600 font-bold text-sm">{symbol}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{symbol === 'BTC' ? 'Bitcoin' : symbol === 'SOL' ? 'Solana' : 'Tether (USDT)'}</h3>
                        <p className="text-sm text-muted-foreground">
                          Crypto withdrawal • Network fees apply • {symbol === 'BTC' ? '1-6 confirmations' : symbol === 'SOL' ? 'Instant' : 'ERC20 Network'}
                        </p>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Min withdrawal: {symbol === 'BTC' ? '0.001 BTC' : symbol === 'SOL' ? '0.1 SOL' : '10 USDT'}
                        </div>
                      </div>
                      <ArrowDownRight size={16} className="text-muted-foreground" />
                    </div>
                  </motion.div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>

      {/* Transaction History */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    transaction.type === 'deposit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}>
                    {transaction.type === 'deposit' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium capitalize">{transaction.type}</p>
                      <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                        {transaction.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{transaction.method} • {transaction.date}</p>
                    {transaction.fee > 0 && (
                      <p className="text-xs text-muted-foreground">Fee: ${transaction.fee}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${
                      transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'deposit' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>


    </motion.div>
  );
}