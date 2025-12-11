import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, MapPin, CreditCard, Wallet, Building2, ChevronRight, Check } from 'lucide-react';
import { NavigationContextType } from '../App';

interface CheckoutScreenProps {
  navigation: NavigationContextType;
  cartItems: any[];
}

const paymentMethods = [
  { id: 1, name: 'UPI', icon: Wallet, description: 'PhonePe, Google Pay, etc.' },
  { id: 2, name: 'Card', icon: CreditCard, description: 'Credit or Debit Card' },
  { id: 3, name: 'Cash on Delivery', icon: Building2, description: 'Pay when delivered' },
];

export function CheckoutScreen({ navigation, cartItems }: CheckoutScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState(1);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 199 ? 0 : 29;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    navigation.navigate('order-confirmation');
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
          </button>
          <h2 className="text-[var(--color-text)]">Checkout</h2>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Delivery Address */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4"
        >
          <h4 className="text-[var(--color-text)] mb-3">Delivery Address</h4>
          <button className="w-full p-4 bg-white rounded-[16px] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-shadow text-left">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="text-[var(--color-text)] mb-1">Home</div>
                <div className="text-[var(--color-text-light)] text-sm leading-relaxed">
                  123 Green Valley, Apartment 4B, Near City Mall, Bangalore - 560001
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[var(--color-text-light)] flex-shrink-0 mt-1" />
            </div>
          </button>
        </motion.div>

        {/* Delivery Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 bg-gradient-to-r from-[#14B8A6]/10 to-[#06B6D4]/10 rounded-[16px] border border-[var(--color-primary)]/20 mb-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center">
              <span className="text-white text-xl">⚡</span>
            </div>
            <div>
              <div className="text-[var(--color-text)] mb-1">Delivery in 10 minutes</div>
              <div className="text-[var(--color-text-light)] text-sm">
                Your order will arrive by 12:25 PM
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4"
        >
          <h4 className="text-[var(--color-text)] mb-3">Order Summary</h4>
          <div className="p-4 bg-white rounded-[16px] shadow-[var(--shadow-soft)]">
            <div className="space-y-3 mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover bg-[var(--color-background)]"
                    />
                    <div>
                      <div className="text-[var(--color-text)] text-sm">{item.name}</div>
                      <div className="text-[var(--color-text-light)] text-xs">
                        {item.weight} × {item.quantity}
                      </div>
                    </div>
                  </div>
                  <div className="text-[var(--color-text)]">₹{item.price * item.quantity}</div>
                </div>
              ))}
            </div>
            <div className="h-px bg-[var(--color-border)] mb-3"></div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[var(--color-text-light)]">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex items-center justify-between text-[var(--color-text-light)]">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'text-[var(--color-success)]' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="h-px bg-[var(--color-border)]"></div>
              <div className="flex items-center justify-between text-[var(--color-text)]">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4"
        >
          <h4 className="text-[var(--color-text)] mb-3">Payment Method</h4>
          <div className="space-y-2">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`w-full p-4 rounded-[16px] transition-all ${
                    selectedPayment === method.id
                      ? 'bg-gradient-to-r from-[#14B8A6]/10 to-[#06B6D4]/10 border-2 border-[var(--color-primary)] shadow-[var(--shadow-soft)]'
                      : 'bg-white border-2 border-transparent shadow-[var(--shadow-soft)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-[12px] flex items-center justify-center ${
                        selectedPayment === method.id
                          ? 'bg-gradient-to-br from-[#14B8A6] to-[#06B6D4]'
                          : 'bg-[var(--color-background)]'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${
                          selectedPayment === method.id ? 'text-white' : 'text-[var(--color-text)]'
                        }`}
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-[var(--color-text)] mb-1">{method.name}</div>
                      <div className="text-[var(--color-text-light)] text-sm">
                        {method.description}
                      </div>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedPayment === method.id
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
                          : 'border-[var(--color-border)]'
                      }`}
                    >
                      {selectedPayment === method.id && <Check className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Place Order Button */}
      <div className="px-6 py-4 bg-white border-t border-[var(--color-border)]">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handlePlaceOrder}
          className="w-full h-14 rounded-[14px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
        >
          <span>Place Order</span>
          <span>₹{total}</span>
        </motion.button>
      </div>
    </div>
  );
}
