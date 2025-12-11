import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Tag, Percent, Gift, Clock } from 'lucide-react';
import { NavigationContextType } from '../App';

interface CouponScreenProps {
  navigation: NavigationContextType;
}

const coupons = [
  {
    id: 1,
    code: 'FRESH50',
    title: '50% OFF',
    description: 'On orders above ₹399',
    discount: 50,
    maxDiscount: 100,
    minOrder: 399,
    expiresIn: '2 days',
    type: 'percentage',
  },
  {
    id: 2,
    code: 'SAVE100',
    title: '₹100 OFF',
    description: 'On orders above ₹499',
    discount: 100,
    minOrder: 499,
    expiresIn: '5 days',
    type: 'flat',
  },
  {
    id: 3,
    code: 'FREESHIP',
    title: 'Free Delivery',
    description: 'On all orders',
    discount: 29,
    minOrder: 0,
    expiresIn: '1 week',
    type: 'delivery',
  },
  {
    id: 4,
    code: 'WELCOME25',
    title: '₹25 OFF',
    description: 'First order special',
    discount: 25,
    minOrder: 199,
    expiresIn: '3 days',
    type: 'flat',
  },
];

export function CouponScreen({ navigation }: CouponScreenProps) {
  const [selectedCoupon, setSelectedCoupon] = useState<number | null>(null);
  const [couponCode, setCouponCode] = useState('');

  const handleApplyCoupon = () => {
    if (selectedCoupon) {
      navigation.goBack();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
          </button>
          <h2 className="text-[var(--color-text)]">Apply Coupon</h2>
        </div>

        {/* Coupon Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
            placeholder="Enter coupon code"
            className="flex-1 h-12 px-4 bg-[var(--color-background)] border-2 border-[var(--color-border)] rounded-[12px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none transition-colors"
          />
          <button className="px-6 h-12 rounded-[12px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white hover:shadow-lg transition-shadow">
            Apply
          </button>
        </div>
      </div>

      {/* Coupons List */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <h4 className="text-[var(--color-text)] mb-4">Available Coupons</h4>
        
        <div className="space-y-3">
          {coupons.map((coupon, index) => (
            <motion.button
              key={coupon.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedCoupon(coupon.id)}
              className={`w-full p-4 rounded-[16px] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all text-left ${
                selectedCoupon === coupon.id
                  ? 'bg-gradient-to-r from-[#14B8A6]/10 to-[#06B6D4]/10 border-2 border-[var(--color-primary)]'
                  : 'bg-white border-2 border-transparent'
              }`}
            >
              <div className="flex gap-4">
                {/* Icon */}
                <div className="w-14 h-14 rounded-[14px] bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center flex-shrink-0">
                  {coupon.type === 'percentage' ? (
                    <Percent className="w-7 h-7 text-white" />
                  ) : coupon.type === 'delivery' ? (
                    <Gift className="w-7 h-7 text-white" />
                  ) : (
                    <Tag className="w-7 h-7 text-white" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="text-[var(--color-text)] mb-1">{coupon.title}</div>
                  <div className="text-[var(--color-text-light)] text-sm mb-2">
                    {coupon.description}
                  </div>
                  
                  {/* Coupon Code */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="px-3 py-1 bg-[var(--color-background)] border border-dashed border-[var(--color-primary)] rounded-lg">
                      <code className="text-[var(--color-primary)] text-sm">{coupon.code}</code>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigator.clipboard.writeText(coupon.code);
                      }}
                      className="text-[var(--color-primary)] text-sm"
                    >
                      Copy
                    </button>
                  </div>

                  {/* Expiry */}
                  <div className="flex items-center gap-1 text-[var(--color-text-light)] text-xs">
                    <Clock className="w-3 h-3" />
                    <span>Expires in {coupon.expiresIn}</span>
                  </div>
                </div>

                {/* Radio */}
                <div className="flex items-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      selectedCoupon === coupon.id
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
                        : 'border-[var(--color-border)]'
                    }`}
                  >
                    {selectedCoupon === coupon.id && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Apply Button */}
      {selectedCoupon && (
        <div className="px-6 py-4 bg-white border-t border-[var(--color-border)]">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleApplyCoupon}
            className="w-full h-14 rounded-[14px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white shadow-lg hover:shadow-xl transition-shadow"
          >
            Apply Coupon
          </motion.button>
        </div>
      )}
    </div>
  );
}
