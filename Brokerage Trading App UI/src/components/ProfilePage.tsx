import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User,
  Camera,
  Edit,
  CreditCard,
  Shield,
  Mail,
  Phone,
  Save,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';

// Mock user data
const mockUser = {
  name: 'John Smith',
  email: 'john.smith@example.com',
  phone: '+1 (555) 123-4567',
  avatar: null,
  joinDate: '2023-06-15',
  verificationStatus: 'verified'
};

const mockPaymentMethods = [
  { id: '1', type: 'bank', name: 'Chase Bank ****1234', primary: true },
  { id: '2', type: 'paypal', name: 'PayPal (john.smith@example.com)', primary: false },
  { id: '3', type: 'crypto', name: 'Bitcoin Wallet', primary: false }
];

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(mockUser);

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

  const handleSave = () => {
    // Simulate API call
    setTimeout(() => {
      toast.success('Profile updated successfully');
      setIsEditing(false);
    }, 1000);
  };

  const handleAvatarUpload = () => {
    // Simulate file upload
    toast.success('Avatar uploaded successfully');
  };

  return (
    <motion.div 
      className="p-4 pb-8 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Profile Header */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={formData.avatar || undefined} />
                  <AvatarFallback className="text-lg">
                    {formData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  size="sm" 
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0"
                  onClick={handleAvatarUpload}
                >
                  <Camera size={14} />
                </Button>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold">{formData.name}</h1>
                  {mockUser.verificationStatus === 'verified' && (
                    <Badge variant="default" className="bg-green-100 text-green-700">
                      <CheckCircle size={12} className="mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  Member since {new Date(mockUser.joinDate).toLocaleDateString()}
                </p>
              </div>

              <Button
                variant={isEditing ? "default" : "outline"}
                onClick={isEditing ? handleSave : () => setIsEditing(true)}
              >
                {isEditing ? (
                  <>
                    <Save size={16} className="mr-2" />
                    Save
                  </>
                ) : (
                  <>
                    <Edit size={16} className="mr-2" />
                    Edit
                  </>
                )}
              </Button>
            </div>

            <Separator className="mb-6" />

            {/* Profile Form */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    disabled={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    disabled={!isEditing}
                    className={!isEditing ? "bg-muted" : ""}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Payment Methods */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CreditCard size={20} />
              Payment Methods
            </CardTitle>
            <Button variant="outline" size="sm">
              Add New
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockPaymentMethods.map((method) => (
              <motion.div
                key={method.id}
                className="flex items-center justify-between p-4 border rounded-lg"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    method.type === 'bank' ? 'bg-blue-100' :
                    method.type === 'paypal' ? 'bg-blue-600' : 'bg-orange-100'
                  }`}>
                    {method.type === 'bank' && <CreditCard size={16} className="text-blue-600" />}
                    {method.type === 'paypal' && <span className="text-white text-xs font-bold">PP</span>}
                    {method.type === 'crypto' && <span className="text-orange-600 text-xs font-bold">₿</span>}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{method.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{method.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {method.primary && (
                    <Badge variant="outline" className="text-xs">Primary</Badge>
                  )}
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Security Settings */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield size={20} />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <motion.div 
              className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div>
                <h3 className="font-medium">Password</h3>
                <p className="text-sm text-muted-foreground">Last updated 30 days ago</p>
              </div>
              <Button variant="outline" size="sm">
                Update
              </Button>
            </motion.div>

            <motion.div 
              className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div>
                <h3 className="font-medium">Two-Factor Authentication</h3>
                <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Button variant="outline" size="sm">
                Enable
              </Button>
            </motion.div>

            <motion.div 
              className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div>
                <h3 className="font-medium">Login Activity</h3>
                <p className="text-sm text-muted-foreground">View recent login attempts</p>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Account Statistics */}
      <motion.div variants={cardVariants}>
        <Card>
          <CardHeader>
            <CardTitle>Account Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <h3 className="text-2xl font-bold text-green-600">47</h3>
                <p className="text-sm text-muted-foreground">Total Trades</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <h3 className="text-2xl font-bold text-blue-600">8</h3>
                <p className="text-sm text-muted-foreground">Watchlist Items</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <h3 className="text-2xl font-bold text-purple-600">$25.4K</h3>
                <p className="text-sm text-muted-foreground">Total Deposited</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <h3 className="text-2xl font-bold text-orange-600">+12.3%</h3>
                <p className="text-sm text-muted-foreground">All-Time Return</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}