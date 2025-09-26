import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Settings,
  ArrowLeft,
  Eye,
  Ban,
  CheckCircle,
  BarChart3,
  Activity,
  Globe,
  Clock
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

// Mock admin data
const mockUsers = [
  { id: 1, name: 'John Smith', email: 'john@example.com', balance: 15250.50, status: 'active', joinDate: '2024-01-15' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', balance: 8750.30, status: 'active', joinDate: '2024-01-10' },
  { id: 3, name: 'Mike Wilson', email: 'mike@example.com', balance: 0, status: 'inactive', joinDate: '2024-01-05' },
  { id: 4, name: 'Emma Davis', email: 'emma@example.com', balance: 22100.75, status: 'active', joinDate: '2023-12-20' },
];

const mockTransactions = [
  { id: 1, user: 'John Smith', type: 'deposit', amount: 5000, method: 'Bank Transfer', status: 'completed', date: '2024-01-15' },
  { id: 2, user: 'Sarah Johnson', type: 'withdraw', amount: 1200, method: 'PayPal', status: 'pending', date: '2024-01-14' },
  { id: 3, user: 'Emma Davis', type: 'deposit', amount: 3000, method: 'Bitcoin', status: 'completed', date: '2024-01-13' },
  { id: 4, user: 'Mike Wilson', type: 'withdraw', amount: 800, method: 'Bank Transfer', status: 'failed', date: '2024-01-12' },
];

const mockAnalytics = {
  totalUsers: 1247,
  activeUsers: 892,
  totalDeposits: 2845000,
  totalWithdrawals: 1950000,
  portfolioValue: 15600000,
  averageBalance: 8750
};

interface AdminDashboardProps {
  onBack: () => void;
}

export function AdminDashboard({ onBack }: AdminDashboardProps) {
  const [users, setUsers] = useState(mockUsers);
  const [appSettings, setAppSettings] = useState({
    tradingEnabled: true,
    maintenanceMode: false,
    supportedAssets: ['AAPL', 'TSLA', 'BTC', 'ETH'],
    tradingHours: '9:00 AM - 4:00 PM EST'
  });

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

  const toggleUserStatus = (userId: number) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
        : user
    ));
  };

  return (
    <motion.div 
      className="p-4 pb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={cardVariants} className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft size={16} />
          </Button>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <Badge variant="secondary" className="bg-red-100 text-red-700">Admin Only</Badge>
        </div>
      </motion.div>

      {/* Admin Tabs */}
      <motion.div variants={cardVariants}>
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="users">User Management</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* User Management */}
          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users size={20} />
                  User Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user) => (
                    <motion.div
                      key={user.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                      whileHover={{ scale: 1.01 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <span className="font-medium text-sm">{user.name.split(' ').map(n => n[0]).join('')}</span>
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground">Joined: {user.joinDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-medium">${user.balance.toLocaleString()}</p>
                          <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                            {user.status}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye size={14} />
                          </Button>
                          <Button 
                            variant={user.status === 'active' ? 'destructive' : 'default'} 
                            size="sm"
                            onClick={() => toggleUserStatus(user.id)}
                          >
                            {user.status === 'active' ? <Ban size={14} /> : <CheckCircle size={14} />}
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Oversight */}
          <TabsContent value="transactions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign size={20} />
                  Transaction Oversight
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTransactions.map((transaction) => (
                    <motion.div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                      whileHover={{ scale: 1.01 }}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          transaction.type === 'deposit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                        }`}>
                          {transaction.type === 'deposit' ? <TrendingUp size={16} /> : <TrendingUp size={16} className="rotate-180" />}
                        </div>
                        <div>
                          <p className="font-medium">{transaction.user}</p>
                          <p className="text-sm text-muted-foreground">
                            {transaction.type} via {transaction.method}
                          </p>
                          <p className="text-xs text-muted-foreground">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className={`font-medium ${
                            transaction.type === 'deposit' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {transaction.type === 'deposit' ? '+' : '-'}${transaction.amount.toLocaleString()}
                          </p>
                          <Badge variant={
                            transaction.status === 'completed' ? 'default' : 
                            transaction.status === 'pending' ? 'secondary' : 'destructive'
                          }>
                            {transaction.status}
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Panel */}
          <TabsContent value="analytics" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Users</p>
                      <h3 className="text-2xl font-bold">{mockAnalytics.totalUsers.toLocaleString()}</h3>
                    </div>
                    <Users size={24} className="text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Active Users</p>
                      <h3 className="text-2xl font-bold text-green-600">{mockAnalytics.activeUsers.toLocaleString()}</h3>
                    </div>
                    <Activity size={24} className="text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Portfolio Value</p>
                      <h3 className="text-2xl font-bold text-blue-600">${(mockAnalytics.portfolioValue / 1000000).toFixed(1)}M</h3>
                    </div>
                    <BarChart3 size={24} className="text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Deposits</p>
                      <h3 className="text-2xl font-bold text-emerald-600">${(mockAnalytics.totalDeposits / 1000000).toFixed(1)}M</h3>
                    </div>
                    <TrendingUp size={24} className="text-emerald-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Withdrawals</p>
                      <h3 className="text-2xl font-bold text-orange-600">${(mockAnalytics.totalWithdrawals / 1000000).toFixed(1)}M</h3>
                    </div>
                    <TrendingUp size={24} className="text-orange-600 rotate-180" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Balance</p>
                      <h3 className="text-2xl font-bold text-purple-600">${mockAnalytics.averageBalance.toLocaleString()}</h3>
                    </div>
                    <DollarSign size={24} className="text-purple-600" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Control */}
          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings size={20} />
                  App Settings Control
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Trading Enabled</Label>
                    <p className="text-sm text-muted-foreground">Allow users to place trades</p>
                  </div>
                  <Switch
                    checked={appSettings.tradingEnabled}
                    onCheckedChange={(checked) => 
                      setAppSettings({...appSettings, tradingEnabled: checked})
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">Disable app access for maintenance</p>
                  </div>
                  <Switch
                    checked={appSettings.maintenanceMode}
                    onCheckedChange={(checked) => 
                      setAppSettings({...appSettings, maintenanceMode: checked})
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="trading-hours">Trading Hours</Label>
                  <Input
                    id="trading-hours"
                    value={appSettings.tradingHours}
                    onChange={(e) => 
                      setAppSettings({...appSettings, tradingHours: e.target.value})
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Supported Assets</Label>
                  <div className="flex flex-wrap gap-2">
                    {appSettings.supportedAssets.map((asset) => (
                      <Badge key={asset} variant="outline">
                        {asset}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="mt-2">
                    Manage Assets
                  </Button>
                </div>

                <div className="pt-4">
                  <Button className="w-full">
                    Save Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
}