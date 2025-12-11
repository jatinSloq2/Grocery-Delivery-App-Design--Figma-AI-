import { motion } from 'motion/react';
import { ChevronLeft, Minus, Plus, Trash2, Tag, ChevronRight, ShoppingBag } from 'lucide-react';
import { NavigationContextType } from '../App';

interface CartScreenProps {
  navigation: NavigationContextType;
  cartItems: any[];
  setCartItems: (items: any[]) => void;
}

export function CartScreen({ navigation, cartItems, setCartItems }: CartScreenProps) {
  const updateQuantity = (itemId: number, delta: number) => {
    setCartItems(
      cartItems
        .map(item =>
          item.id === itemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (itemId: number) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 199 ? 0 : 29;
  const discount = 0;
  const total = subtotal + deliveryFee - discount;

  if (cartItems.length === 0) {
    return (
      <div className="h-screen flex flex-col bg-white">
        {/* Header */}
        <div className="px-6 pt-12 pb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigation.goBack()}
              className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
            </button>
            <h2 className="text-[var(--color-text)]">Cart</h2>
          </div>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#14B8A6]/10 to-[#8B5CF6]/10 flex items-center justify-center mb-6">
            <ShoppingBag className="w-16 h-16 text-[var(--color-primary)]" />
          </div>
          <h3 className="text-[var(--color-text)] mb-3">Your cart is empty</h3>
          <p className="text-[var(--color-text-light)] text-center mb-8">
            Looks like you haven't added anything to your cart yet
          </p>
          <button
            onClick={() => navigation.navigate('home')}
            className="px-8 h-14 rounded-[14px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white shadow-lg hover:shadow-xl transition-shadow"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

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
            <h2 className="text-[var(--color-text)]">Cart</h2>
          </div>
          <div className="text-[var(--color-text-light)]">
            {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="space-y-3">
          {cartItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-[16px] p-4 shadow-[var(--shadow-soft)]"
            >
              <div className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-[12px] object-cover bg-[var(--color-background)]"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-[var(--color-text)] mb-1">{item.name}</div>
                      <div className="text-[var(--color-text-light)] text-sm">{item.weight}</div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-8 h-8 rounded-lg bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-error)]/10 hover:text-[var(--color-error)] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-[var(--color-text)]">₹{item.price * item.quantity}</div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-8 rounded-lg bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
                      >
                        <Minus className="w-4 h-4 text-[var(--color-text)]" />
                      </button>
                      <div className="w-10 text-center text-[var(--color-text)]">
                        {item.quantity}
                      </div>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center text-white"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Apply Coupon */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => navigation.navigate('coupon')}
          className="w-full mt-4 p-4 bg-white rounded-[16px] shadow-[var(--shadow-soft)] flex items-center gap-3 hover:shadow-[var(--shadow-medium)] transition-shadow"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#14B8A6]/10 to-[#8B5CF6]/10 flex items-center justify-center">
            <Tag className="w-6 h-6 text-[var(--color-primary)]" />
          </div>
          <div className="flex-1 text-left">
            <div className="text-[var(--color-text)] mb-1">Apply Coupon</div>
            <div className="text-[var(--color-text-light)] text-sm">Save more with exclusive offers</div>
          </div>
          <ChevronRight className="w-5 h-5 text-[var(--color-text-light)]" />
        </motion.button>

        {/* Bill Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-4 p-4 bg-white rounded-[16px] shadow-[var(--shadow-soft)]"
        >
          <h4 className="text-[var(--color-text)] mb-4">Bill Details</h4>
          <div className="space-y-3">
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
            {deliveryFee > 0 && (
              <div className="text-[var(--color-text-light)] text-sm">
                Add ₹{199 - subtotal} more for free delivery
              </div>
            )}
            {discount > 0 && (
              <div className="flex items-center justify-between text-[var(--color-success)]">
                <span>Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}
            <div className="h-px bg-[var(--color-border)]"></div>
            <div className="flex items-center justify-between text-[var(--color-text)]">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Checkout Button */}
      <div className="px-6 py-4 bg-white border-t border-[var(--color-border)]">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigation.navigate('checkout')}
          className="w-full h-14 rounded-[14px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
        >
          <span>Proceed to Checkout</span>
          <span>₹{total}</span>
        </motion.button>
      </div>
    </div>
  );
}
