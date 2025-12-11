import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Lock } from 'lucide-react';
import { NavigationContextType } from '../App';

interface OTPScreenProps {
  navigation: NavigationContextType;
}

export function OTPScreen({ navigation }: OTPScreenProps) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    inputRefs.current[0]?.focus();
    
    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(countdown);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all filled
    if (newOtp.every(digit => digit !== '') && index === 5) {
      setTimeout(() => {
        navigation.navigate('location');
      }, 500);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <button
          onClick={() => navigation.goBack()}
          className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center mb-6">
            <Lock className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-[var(--color-text)] mb-3">Verify your number</h2>
          <p className="text-[var(--color-text-light)]">
            We've sent a 6-digit OTP to{' '}
            <span className="text-[var(--color-text)]">
              +91 {navigation.navigationData?.phoneNumber || 'XXXXXXXXXX'}
            </span>
          </p>
        </motion.div>

        {/* OTP Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex gap-3 justify-between mb-6">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="tel"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-[52px] h-14 text-center bg-[var(--color-background)] border-2 border-[var(--color-border)] rounded-[14px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none transition-colors"
              />
            ))}
          </div>

          {/* Resend Timer */}
          <div className="text-center">
            {timer > 0 ? (
              <p className="text-[var(--color-text-light)]">
                Resend OTP in <span className="text-[var(--color-primary)]">{timer}s</span>
              </p>
            ) : (
              <button className="text-[var(--color-primary)]">
                Resend OTP
              </button>
            )}
          </div>
        </motion.div>

        {/* Auto-detecting message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-2 text-[var(--color-text-light)] text-sm"
        >
          <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-pulse"></div>
          <span>Auto-detecting OTP...</span>
        </motion.div>
      </div>

      {/* Help Text */}
      <div className="px-6 pb-8">
        <p className="text-center text-[var(--color-text-light)] text-sm">
          Didn't receive the OTP?{' '}
          <button className="text-[var(--color-primary)]">Get help</button>
        </p>
      </div>
    </div>
  );
}
