import { motion } from 'motion/react';
import { ChevronLeft, MapPin, Phone, Package, Bike, CheckCircle, Clock } from 'lucide-react';
import { NavigationContextType } from '../App';

interface OrderTrackingScreenProps {
  navigation: NavigationContextType;
}

const trackingSteps = [
  { id: 1, title: 'Order Placed', time: '11:30 AM', status: 'completed', icon: CheckCircle },
  { id: 2, title: 'Order Confirmed', time: '11:31 AM', status: 'completed', icon: Package },
  { id: 3, title: 'Out for Delivery', time: '11:35 AM', status: 'active', icon: Bike },
  { id: 4, title: 'Delivered', time: 'Expected by 11:45 AM', status: 'pending', icon: MapPin },
];

export function OrderTrackingScreen({ navigation }: OrderTrackingScreenProps) {
  const orderId = navigation.navigationData?.orderId || '#FRH845923';

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-12 pb-4 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[var(--color-text)]">Track Order</h2>
            <p className="text-[var(--color-text-light)] text-sm">{orderId}</p>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="relative h-64 bg-gradient-to-br from-[#14B8A6]/20 via-[#06B6D4]/20 to-[#8B5CF6]/20">
        {/* Simulated map with delivery person marker */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center shadow-lg"
          >
            <Bike className="w-8 h-8 text-white" />
          </motion.div>
        </div>

        {/* Destination marker */}
        <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
          <MapPin className="w-6 h-6 text-[var(--color-primary)]" />
        </div>

        {/* ETA Banner */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-6 py-3 bg-white rounded-full shadow-lg">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[var(--color-primary)]" />
            <span className="text-[var(--color-text)]">Arriving in 5 minutes</span>
          </div>
        </div>
      </div>

      {/* Delivery Person Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-6 -mt-6 p-4 bg-white rounded-[16px] shadow-lg border border-[var(--color-border)] relative z-10"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center text-white text-xl">
            R
          </div>
          <div className="flex-1">
            <div className="text-[var(--color-text)] mb-1">Rahul Kumar</div>
            <div className="text-[var(--color-text-light)] text-sm">Delivery Partner</div>
          </div>
          <button className="w-12 h-12 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors">
            <Phone className="w-5 h-5 text-[var(--color-primary)]" />
          </button>
        </div>
      </motion.div>

      {/* Tracking Steps */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <h4 className="text-[var(--color-text)] mb-4">Order Status</h4>
        
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[var(--color-border)]"></div>

          <div className="space-y-6">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = step.status === 'completed';
              const isActive = step.status === 'active';

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative flex gap-4"
                >
                  {/* Icon */}
                  <div
                    className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                      isCompleted || isActive
                        ? 'bg-gradient-to-br from-[#14B8A6] to-[#06B6D4]'
                        : 'bg-[var(--color-background)] border-2 border-[var(--color-border)]'
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isCompleted || isActive ? 'text-white' : 'text-[var(--color-text-light)]'
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    <div
                      className={`mb-1 ${
                        isCompleted || isActive
                          ? 'text-[var(--color-text)]'
                          : 'text-[var(--color-text-light)]'
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-[var(--color-text-light)] text-sm">{step.time}</div>
                  </div>

                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-3 h-3 bg-[var(--color-primary)] rounded-full mt-4"
                    />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-6 py-4 border-t border-[var(--color-border)] space-y-3">
        <button className="w-full h-14 rounded-[14px] border-2 border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-background)] transition-colors">
          View Order Details
        </button>
        <button className="w-full h-14 rounded-[14px] border-2 border-[var(--color-error)]/20 text-[var(--color-error)] hover:bg-[var(--color-error)]/5 transition-colors">
          Cancel Order
        </button>
      </div>
    </div>
  );
}
