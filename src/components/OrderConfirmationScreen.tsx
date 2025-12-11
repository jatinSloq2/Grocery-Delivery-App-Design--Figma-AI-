import { useEffect } from 'react';
import { motion } from 'motion/react';
import { CheckCircle, Home, Package } from 'lucide-react';
import { NavigationContextType } from '../App';

interface OrderConfirmationScreenProps {
  navigation: NavigationContextType;
}

export function OrderConfirmationScreen({ navigation }: OrderConfirmationScreenProps) {
  const orderId = '#FRH' + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="h-screen flex flex-col bg-white">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="relative mb-8"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(20, 184, 166, 0.4)",
                "0 0 0 40px rgba(20, 184, 166, 0)",
              ]
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center"
          >
            <CheckCircle className="w-20 h-20 text-white" strokeWidth={2} />
          </motion.div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h2 className="text-[var(--color-text)] mb-3">Order Placed Successfully!</h2>
          <p className="text-[var(--color-text-light)] mb-2">
            Your order {orderId} has been confirmed
          </p>
          <p className="text-[var(--color-text-light)]">
            Estimated delivery in <span className="text-[var(--color-primary)]">10 minutes</span>
          </p>
        </motion.div>

        {/* Order Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-sm p-6 bg-[var(--color-background)] rounded-[20px] mb-8"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[var(--color-text-light)]">Order ID</span>
              <span className="text-[var(--color-text)]">{orderId}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--color-text-light)]">Payment</span>
              <span className="text-[var(--color-success)]">Paid</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[var(--color-text-light)]">Delivery Time</span>
              <span className="text-[var(--color-text)]">10 min</span>
            </div>
          </div>
        </motion.div>

        {/* Confetti Effect (visual hint) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, delay: 0.2 }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#14B8A6] rounded-full"></div>
          <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-[#8B5CF6] rounded-full"></div>
          <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-[#06B6D4] rounded-full"></div>
          <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-[#14B8A6] rounded-full"></div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigation.navigate('order-tracking')}
          className="w-full h-14 rounded-[14px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
        >
          <Package className="w-5 h-5" />
          <span>Track Order</span>
        </motion.button>
        
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigation.navigate('home')}
          className="w-full h-14 rounded-[14px] border-2 border-[var(--color-border)] text-[var(--color-text)] flex items-center justify-center gap-2 hover:bg-[var(--color-background)] transition-colors"
        >
          <Home className="w-5 h-5" />
          <span>Back to Home</span>
        </motion.button>
      </div>
    </div>
  );
}
