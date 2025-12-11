import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Heart, Share2, Minus, Plus, ShoppingCart, Tag, Clock, Award } from 'lucide-react';
import { NavigationContextType } from '../App';

interface ProductDetailsScreenProps {
  navigation: NavigationContextType;
  cartItems: any[];
  setCartItems: (items: any[]) => void;
}

export function ProductDetailsScreen({ navigation, cartItems, setCartItems }: ProductDetailsScreenProps) {
  const product = navigation.navigationData?.product || {
    id: 1,
    name: 'Fresh Tomatoes',
    weight: '500g',
    price: 32,
    originalPrice: 45,
    discount: 29,
    rating: 4.5,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Fresh, ripe tomatoes sourced directly from local farms. Perfect for salads, cooking, and making sauces.',
  };

  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleAddToCart = () => {
    const existingItem = cartItems.find(item => item.id === product.id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }
    navigation.navigate('cart');
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header with Image */}
      <div className="relative h-[45%] bg-[var(--color-background)]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Header Buttons */}
        <div className="absolute top-0 left-0 right-0 px-6 pt-12 flex items-center justify-between">
          <button
            onClick={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md"
            >
              <Heart
                className={`w-5 h-5 ${isFavorite ? 'fill-[var(--color-error)] text-[var(--color-error)]' : 'text-[var(--color-text)]'}`}
              />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md">
              <Share2 className="w-5 h-5 text-[var(--color-text)]" />
            </button>
          </div>
        </div>

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute bottom-4 right-6 px-4 py-2 bg-[var(--color-error)] rounded-full text-white flex items-center gap-2 shadow-lg">
            <Tag className="w-4 h-4" />
            <span>{product.discount}% OFF</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-6">
          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h2 className="text-[var(--color-text)] mb-2">{product.name}</h2>
            <div className="text-[var(--color-text-light)] mb-3">{product.weight}</div>
            
            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1 px-3 py-1 bg-[#10B981]/10 rounded-lg">
                <span className="text-[#10B981]">★</span>
                <span className="text-[#10B981]">{product.rating}</span>
              </div>
              <span className="text-[var(--color-text-light)] text-sm">
                ({product.reviews || 124} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <div className="text-[var(--color-text)] text-3xl">₹{product.price}</div>
              {product.originalPrice > product.price && (
                <>
                  <div className="text-[var(--color-text-light)] text-xl line-through">
                    ₹{product.originalPrice}
                  </div>
                  <div className="text-[var(--color-success)]">
                    Save ₹{product.originalPrice - product.price}
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-3 gap-3 mb-6"
          >
            <div className="p-3 bg-[var(--color-background)] rounded-[12px] text-center">
              <Clock className="w-6 h-6 text-[var(--color-primary)] mx-auto mb-2" />
              <div className="text-[var(--color-text)] text-sm mb-1">10 min</div>
              <div className="text-[var(--color-text-light)] text-xs">Delivery</div>
            </div>
            <div className="p-3 bg-[var(--color-background)] rounded-[12px] text-center">
              <Award className="w-6 h-6 text-[var(--color-primary)] mx-auto mb-2" />
              <div className="text-[var(--color-text)] text-sm mb-1">Fresh</div>
              <div className="text-[var(--color-text-light)] text-xs">Quality</div>
            </div>
            <div className="p-3 bg-[var(--color-background)] rounded-[12px] text-center">
              <Tag className="w-6 h-6 text-[var(--color-primary)] mx-auto mb-2" />
              <div className="text-[var(--color-text)] text-sm mb-1">Best</div>
              <div className="text-[var(--color-text-light)] text-xs">Price</div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <h4 className="text-[var(--color-text)] mb-3">Product Details</h4>
            <p className="text-[var(--color-text-light)] leading-relaxed">
              {product.description || 'Fresh, high-quality product sourced from trusted suppliers. Perfect for your daily needs.'}
            </p>
          </motion.div>

          {/* Quantity Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <h4 className="text-[var(--color-text)] mb-3">Quantity</h4>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className={`w-12 h-12 rounded-[12px] flex items-center justify-center transition-all ${
                  quantity <= 1
                    ? 'bg-[var(--color-border)] text-[var(--color-text-light)] cursor-not-allowed'
                    : 'bg-[var(--color-background)] text-[var(--color-text)] hover:bg-[var(--color-border)]'
                }`}
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="w-16 h-12 rounded-[12px] bg-[var(--color-background)] flex items-center justify-center text-[var(--color-text)]">
                {quantity}
              </div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 rounded-[12px] bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center text-white hover:shadow-lg transition-shadow"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="px-6 py-4 border-t border-[var(--color-border)] bg-white">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="text-[var(--color-text-light)] text-sm mb-1">Total Price</div>
            <div className="text-[var(--color-text)] text-2xl">₹{product.price * quantity}</div>
          </div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="flex-1 h-14 rounded-[14px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Add to Cart</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
