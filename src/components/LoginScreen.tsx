import { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, ShoppingBag, Zap } from 'lucide-react';
import { NavigationContextType } from '../App';

interface LoginScreenProps {
  navigation: NavigationContextType;
}

export function LoginScreen({ navigation }: LoginScreenProps) {
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleContinue = () => {
    if (phoneNumber.length === 10) {
      navigation.navigate('otp', { phoneNumber });
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-[#14B8A6]/5 via-white to-[#8B5CF6]/5">
      {/* Header with Logo */}
      <div className="pt-16 px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <div className="w-20 h-20 bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] rounded-[20px] flex items-center justify-center shadow-lg">
              <ShoppingBag className="w-10 h-10 text-white" strokeWidth={2.5} />
            </div>
            <div className="absolute -top-1 -right-1 w-7 h-7 bg-[#8B5CF6] rounded-full flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white fill-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-[var(--color-text)] mb-2">Welcome to FreshCart</h1>
          <p className="text-[var(--color-text-light)]">
            Enter your mobile number to get started
          </p>
        </motion.div>
      </div>

      {/* Phone Number Input */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex-1 px-6"
      >
        <div className="bg-white rounded-[20px] p-6 shadow-[var(--shadow-soft)]">
          <label className="block mb-3 text-[var(--color-text)]">
            Mobile Number
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
              <Phone className="w-5 h-5 text-[var(--color-primary)]" />
              <span className="text-[var(--color-text)]">+91</span>
              <div className="w-px h-6 bg-[var(--color-border)]"></div>
            </div>
            <input
              type="tel"
              maxLength={10}
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="Enter 10-digit mobile number"
              className="w-full h-14 pl-24 pr-4 bg-[var(--color-background)] border-2 border-[var(--color-border)] rounded-[14px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none transition-colors"
            />
          </div>
          
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleContinue}
            disabled={phoneNumber.length !== 10}
            className={`w-full h-14 mt-6 rounded-[14px] font-medium text-white transition-all ${
              phoneNumber.length === 10
                ? 'bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] shadow-lg hover:shadow-xl'
                : 'bg-[var(--color-border)] cursor-not-allowed'
            }`}
          >
            Continue
          </motion.button>
        </div>

        {/* Terms */}
        <p className="text-center text-[var(--color-text-light)] mt-6 px-4">
          By continuing, you agree to our{' '}
          <span className="text-[var(--color-primary)]">Terms of Service</span> and{' '}
          <span className="text-[var(--color-primary)]">Privacy Policy</span>
        </p>
      </motion.div>

      {/* Bottom Illustration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="h-32 relative overflow-hidden"
      >
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#14B8A6]/10 to-transparent"></div>
      </motion.div>
    </div>
  );
}
