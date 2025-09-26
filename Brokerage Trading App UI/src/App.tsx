import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PieChart, 
  TrendingUp, 
  Wallet, 
  User, 
  Settings,
  Home,
  BarChart3
} from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { AuthFlow } from './components/AuthFlow';
import { AdminDashboard } from './components/AdminDashboard';
import { PortfolioPage } from './components/PortfolioPage';
import { MarketPage } from './components/MarketPage';
import { WalletPage } from './components/WalletPage';
import { ProfilePage } from './components/ProfilePage';
import { SettingsPage } from './components/SettingsPage';

const tabs = [
  { id: 'portfolio', label: 'Portfolio', icon: PieChart, component: PortfolioPage },
  { id: 'market', label: 'Market', icon: TrendingUp, component: MarketPage },
  { id: 'wallet', label: 'Wallet', icon: Wallet, component: WalletPage },
  { id: 'profile', label: 'Profile', icon: User, component: ProfilePage },
  { id: 'settings', label: 'Settings', icon: Settings, component: SettingsPage },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('portfolio');
  const [isLoaded, setIsLoaded] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    // Listen for navigation events from Portfolio page
    const handleNavigation = (event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.type === 'navigate-to-wallet-deposits') {
        setActiveTab('wallet');
        // Add small delay to ensure tab switch happens first
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('set-wallet-tab', { detail: 'deposit' }));
        }, 100);
      } else if (customEvent.type === 'navigate-to-wallet-withdrawals') {
        setActiveTab('wallet');
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('set-wallet-tab', { detail: 'withdraw' }));
        }, 100);
      }
    };

    window.addEventListener('navigate-to-wallet-deposits', handleNavigation);
    window.addEventListener('navigate-to-wallet-withdrawals', handleNavigation);

    return () => {
      window.removeEventListener('navigate-to-wallet-deposits', handleNavigation);
      window.removeEventListener('navigate-to-wallet-withdrawals', handleNavigation);
    };
  }, []);

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setShowAdmin(false);
    setActiveTab('portfolio');
  };

  // If not authenticated, show auth flow
  if (!user) {
    return <AuthFlow onAuthSuccess={handleAuthSuccess} />;
  }

  // If admin dashboard is active
  if (showAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <AdminDashboard onBack={() => setShowAdmin(false)} />
        <Toaster />
      </div>
    );
  }

  const getActiveComponent = () => {
    const tab = tabs.find(tab => tab.id === activeTab);
    if (!tab) return PortfolioPage;

    // Pass special props to certain components
    if (activeTab === 'settings') {
      return () => <SettingsPage user={user} onAdminAccess={() => setShowAdmin(true)} />;
    }
    return tab.component;
  };

  const ActiveComponent = getActiveComponent();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Main Content */}
      <div className="flex-1 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="h-full"
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50"
        initial={{ y: 100 }}
        animate={{ y: isLoaded ? 0 : 100 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <div className="flex items-center justify-around px-4 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-center py-2 px-3 relative"
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className={`p-2 rounded-xl transition-colors duration-200 ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  animate={{
                    scale: isActive ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.2, ease: 'easeInOut' }}
                >
                  <Icon size={20} />
                </motion.div>
                <motion.span 
                  className="text-xs mt-1"
                  animate={{
                    color: isActive ? 'var(--primary)' : 'var(--muted-foreground)',
                    fontWeight: isActive ? 600 : 400
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {tab.label}
                </motion.span>
                
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    className="absolute -top-1 left-1/2 w-1 h-1 bg-primary rounded-full"
                    layoutId="activeIndicator"
                    initial={false}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ x: '-50%' }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}