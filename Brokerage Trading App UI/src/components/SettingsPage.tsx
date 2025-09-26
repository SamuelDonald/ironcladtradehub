import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings,
  Bell,
  Moon,
  Sun,
  FileText,
  LogOut,
  ChevronRight,
  Globe,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Label } from './ui/label';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';
import { toast } from 'sonner@2.0.3';

interface SettingsPageProps {
  user?: { isAdmin?: boolean };
  onAdminAccess?: () => void;
}

export function SettingsPage({ user, onAdminAccess }: SettingsPageProps) {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    soundEffects: true,
    priceAlerts: true,
    marketUpdates: false,
    newsNotifications: true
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

  const updateSetting = (key: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    toast.success(`${key.replace(/([A-Z])/g, ' $1').toLowerCase()} ${value ? 'enabled' : 'disabled'}`);
  };

  const handleLogout = () => {
    toast.success('Logged out successfully');
    // Here you would typically handle the logout logic
  };

  return (
    <motion.div 
      className="p-4 pb-8 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={cardVariants}>
        <div className="flex items-center gap-3 mb-6">
          <Settings size={24} />
          <h1 className="text-2xl font-bold">Settings</h1>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell size={20} />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="all-notifications" className="text-base">All Notifications</Label>
                <p className="text-sm text-muted-foreground">Enable or disable all notifications</p>
              </div>
              <Switch
                id="all-notifications"
                checked={settings.notifications}
                onCheckedChange={(checked) => updateSetting('notifications', checked)}
              />
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="price-alerts" className="text-sm">Price Alerts</Label>
                  <p className="text-xs text-muted-foreground">Get notified when prices hit your targets</p>
                </div>
                <Switch
                  id="price-alerts"
                  checked={settings.priceAlerts}
                  onCheckedChange={(checked) => updateSetting('priceAlerts', checked)}
                  disabled={!settings.notifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="market-updates" className="text-sm">Market Updates</Label>
                  <p className="text-xs text-muted-foreground">Daily market summaries and trends</p>
                </div>
                <Switch
                  id="market-updates"
                  checked={settings.marketUpdates}
                  onCheckedChange={(checked) => updateSetting('marketUpdates', checked)}
                  disabled={!settings.notifications}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="news-notifications" className="text-sm">News Notifications</Label>
                  <p className="text-xs text-muted-foreground">Breaking news and market events</p>
                </div>
                <Switch
                  id="news-notifications"
                  checked={settings.newsNotifications}
                  onCheckedChange={(checked) => updateSetting('newsNotifications', checked)}
                  disabled={!settings.notifications}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Appearance */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {settings.darkMode ? <Moon size={20} /> : <Sun size={20} />}
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="dark-mode" className="text-base">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Switch between light and dark themes</p>
              </div>
              <Switch
                id="dark-mode"
                checked={settings.darkMode}
                onCheckedChange={(checked) => updateSetting('darkMode', checked)}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="sound-effects" className="text-sm">Sound Effects</Label>
                <p className="text-xs text-muted-foreground">Play sounds for trades and notifications</p>
              </div>
              <Switch
                id="sound-effects"
                checked={settings.soundEffects}
                onCheckedChange={(checked) => updateSetting('soundEffects', checked)}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* General Settings */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle>General</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <motion.div 
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-center gap-3">
                <Globe size={18} className="text-muted-foreground" />
                <div>
                  <p className="font-medium">Language</p>
                  <p className="text-sm text-muted-foreground">English (US)</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </motion.div>

            <motion.div 
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-muted-foreground" />
                <div>
                  <p className="font-medium">Terms & Conditions</p>
                  <p className="text-sm text-muted-foreground">View our terms of service</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </motion.div>

            <motion.div 
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="flex items-center gap-3">
                <FileText size={18} className="text-muted-foreground" />
                <div>
                  <p className="font-medium">Privacy Policy</p>
                  <p className="text-sm text-muted-foreground">How we handle your data</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Support */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Support</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <motion.div 
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div>
                <p className="font-medium">Help Center</p>
                <p className="text-sm text-muted-foreground">Get answers to common questions</p>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </motion.div>

            <motion.div 
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div>
                <p className="font-medium">Contact Support</p>
                <p className="text-sm text-muted-foreground">Get help from our team</p>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </motion.div>

            <motion.div 
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div>
                <p className="font-medium">App Version</p>
                <p className="text-sm text-muted-foreground">v2.1.0 (Latest)</p>
              </div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Admin Section */}
      {user?.isAdmin && (
        <motion.div variants={cardVariants}>
          <Card>
            <CardContent className="p-4">
              <motion.div
                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={onAdminAccess}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <Settings size={18} className="text-red-600" />
                  </div>
                  <div>
                    <p className="font-medium text-red-600">Admin Dashboard</p>
                    <p className="text-sm text-muted-foreground">Access admin controls and analytics</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-muted-foreground" />
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Logout */}
      <motion.div variants={cardVariants}>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button variant="destructive" className="w-full" size="lg">
                <LogOut size={18} className="mr-2" />
                Logout
              </Button>
            </motion.div>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to logout?</AlertDialogTitle>
              <AlertDialogDescription>
                You will need to sign in again to access your account.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleLogout} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Logout
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </motion.div>

      {/* App Info */}
      <motion.div variants={cardVariants}>
        <div className="text-center text-sm text-muted-foreground pt-4">
          <p>TradeApp v2.1.0</p>
          <p>© 2024 TradeApp Inc. All rights reserved.</p>
        </div>
      </motion.div>
    </motion.div>
  );
}