import { motion } from 'motion/react';
import { ChevronLeft, User, MapPin, Heart, Bell, HelpCircle, FileText, LogOut, ChevronRight, Settings, Gift } from 'lucide-react';
import { NavigationContextType } from '../App';

interface ProfileScreenProps {
  navigation: NavigationContextType;
}

const menuItems = [
  { id: 1, icon: User, label: 'Edit Profile', action: 'profile-edit' },
  { id: 2, icon: MapPin, label: 'Saved Addresses', action: 'addresses', screen: 'location' },
  { id: 3, icon: Heart, label: 'Favorites', action: 'favorites' },
  { id: 4, icon: Gift, label: 'Offers & Rewards', action: 'offers' },
  { id: 5, icon: Bell, label: 'Notifications', action: 'notifications', screen: 'notifications' },
  { id: 6, icon: Settings, label: 'Settings', action: 'settings' },
  { id: 7, icon: HelpCircle, label: 'Help & Support', action: 'help', screen: 'help-support' },
  { id: 8, icon: FileText, label: 'Terms & Policies', action: 'terms' },
];

export function ProfileScreen({ navigation }: ProfileScreenProps) {
  const handleMenuClick = (item: typeof menuItems[0]) => {
    if (item.screen) {
      navigation.navigate(item.screen as any);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <h2 className="text-white">Profile</h2>
        </div>

        {/* Profile Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
            <User className="w-10 h-10 text-[var(--color-primary)]" />
          </div>
          <div className="flex-1">
            <h3 className="text-white mb-1">Priya Sharma</h3>
            <p className="text-white/90 text-sm">+91 98765 43210</p>
            <p className="text-white/80 text-sm">priya.sharma@email.com</p>
          </div>
        </motion.div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3"
        >
          <div className="bg-white rounded-[16px] p-4 shadow-[var(--shadow-soft)] text-center">
            <div className="text-[var(--color-text)] text-2xl mb-1">24</div>
            <div className="text-[var(--color-text-light)] text-xs">Orders</div>
          </div>
          <div className="bg-white rounded-[16px] p-4 shadow-[var(--shadow-soft)] text-center">
            <div className="text-[var(--color-primary)] text-2xl mb-1">₹450</div>
            <div className="text-[var(--color-text-light)] text-xs">Saved</div>
          </div>
          <div className="bg-white rounded-[16px] p-4 shadow-[var(--shadow-soft)] text-center">
            <div className="text-[var(--color-text)] text-2xl mb-1">12</div>
            <div className="text-[var(--color-text-light)] text-xs">Favorites</div>
          </div>
        </motion.div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 overflow-y-auto px-6">
        <div className="space-y-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                onClick={() => handleMenuClick(item)}
                className="w-full flex items-center gap-4 p-4 bg-white rounded-[16px] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all"
              >
                <div className="w-12 h-12 rounded-[12px] bg-[var(--color-background)] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[var(--color-primary)]" />
                </div>
                <div className="flex-1 text-left">
                  <div className="text-[var(--color-text)]">{item.label}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-[var(--color-text-light)]" />
              </motion.button>
            );
          })}
        </div>

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full flex items-center justify-center gap-3 p-4 mt-4 mb-6 bg-[var(--color-error)]/10 text-[var(--color-error)] rounded-[16px] hover:bg-[var(--color-error)]/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </motion.button>

        {/* App Version */}
        <div className="text-center text-[var(--color-text-light)] text-sm pb-6">
          FreshCart v1.0.0
        </div>
      </div>
    </div>
  );
}
