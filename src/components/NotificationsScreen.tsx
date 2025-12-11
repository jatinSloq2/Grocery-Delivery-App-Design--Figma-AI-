import { motion } from 'motion/react';
import { ChevronLeft, Package, Tag, Gift, Truck, Bell } from 'lucide-react';
import { NavigationContextType } from '../App';

interface NotificationsScreenProps {
  navigation: NavigationContextType;
}

const notifications = [
  {
    id: 1,
    type: 'order',
    icon: Package,
    title: 'Order Delivered',
    message: 'Your order #FRH845923 has been delivered successfully',
    time: '10 mins ago',
    read: false,
    color: 'from-[#10B981] to-[#059669]',
  },
  {
    id: 2,
    type: 'offer',
    icon: Tag,
    title: 'Limited Time Offer!',
    message: 'Get 50% OFF on fresh vegetables. Use code FRESH50',
    time: '1 hour ago',
    read: false,
    color: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    id: 3,
    type: 'reward',
    icon: Gift,
    title: 'You\'ve Earned Rewards',
    message: '₹50 cashback added to your wallet',
    time: '3 hours ago',
    read: true,
    color: 'from-[#8B5CF6] to-[#7C3AED]',
  },
  {
    id: 4,
    type: 'delivery',
    icon: Truck,
    title: 'Out for Delivery',
    message: 'Your order #FRH845822 is on its way',
    time: 'Yesterday',
    read: true,
    color: 'from-[#14B8A6] to-[#0D9488]',
  },
  {
    id: 5,
    type: 'offer',
    icon: Tag,
    title: 'Weekend Special',
    message: 'Free delivery on orders above ₹499 this weekend',
    time: 'Yesterday',
    read: true,
    color: 'from-[#06B6D4] to-[#0891B2]',
  },
];

export function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigation.goBack()}
              className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
            </button>
            <h2 className="text-[var(--color-text)]">Notifications</h2>
          </div>
          <button className="text-[var(--color-primary)] text-sm">Mark all read</button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <motion.button
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`w-full flex items-start gap-4 p-4 border-b border-[var(--color-border)] hover:bg-[var(--color-background)] transition-colors text-left ${
                !notification.read ? 'bg-[var(--color-primary)]/5' : 'bg-white'
              }`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-[12px] bg-gradient-to-br ${notification.color} flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-[var(--color-text)]">{notification.title}</h4>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
                <p className="text-[var(--color-text-light)] text-sm mb-2 leading-relaxed">
                  {notification.message}
                </p>
                <div className="text-[var(--color-text-light)] text-xs">{notification.time}</div>
              </div>
            </motion.button>
          );
        })}

        {/* Empty State */}
        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#14B8A6]/10 to-[#8B5CF6]/10 flex items-center justify-center mb-6">
              <Bell className="w-16 h-16 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-[var(--color-text)] mb-3">No Notifications</h3>
            <p className="text-[var(--color-text-light)] text-center">
              You're all caught up! No new notifications at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
