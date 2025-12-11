import { motion } from 'motion/react';
import { MapPin, Search, ShoppingCart, Bell, ChevronRight, Zap, Tag, Percent, Apple, Milk, Sandwich, Cookie, Sparkles } from 'lucide-react';
import { NavigationContextType } from '../App';

interface HomeScreenProps {
  navigation: NavigationContextType;
  cartItems: any[];
}

const categories = [
  { id: 1, name: 'Fruits & Vegetables', icon: Apple, color: 'from-[#10B981] to-[#059669]', items: 150 },
  { id: 2, name: 'Dairy & Eggs', icon: Milk, color: 'from-[#14B8A6] to-[#0D9488]', items: 85 },
  { id: 3, name: 'Bakery', icon: Sandwich, color: 'from-[#F59E0B] to-[#D97706]', items: 120 },
  { id: 4, name: 'Snacks', icon: Cookie, color: 'from-[#8B5CF6] to-[#7C3AED]', items: 200 },
];

const banners = [
  { id: 1, title: '50% OFF', subtitle: 'On Fresh Vegetables', color: 'from-[#14B8A6] to-[#06B6D4]', image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 2, title: 'Free Delivery', subtitle: 'On orders above ₹499', color: 'from-[#8B5CF6] to-[#7C3AED]', image: 'https://images.unsplash.com/photo-1718361085042-5bdc62653bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdHMlMjBiYXNrZXQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjU0NzI0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

const featuredProducts = [
  { id: 1, name: 'Fresh Tomatoes', weight: '500g', price: 32, originalPrice: 45, discount: 29, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 2, name: 'Mixed Fruits', weight: '1kg', price: 180, originalPrice: 250, discount: 28, image: 'https://images.unsplash.com/photo-1718361085042-5bdc62653bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdHMlMjBiYXNrZXQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjU0NzI0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 3, name: 'Fresh Milk', weight: '1L', price: 62, originalPrice: 70, discount: 11, image: 'https://images.unsplash.com/photo-1621458472871-d8b6a409aba1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMHByb2R1Y3RzJTIwbWlsa3xlbnwxfHx8fDE3NjU0NzIzODV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 4, name: 'Fresh Bread', weight: '400g', price: 45, originalPrice: 55, discount: 18, image: 'https://images.unsplash.com/photo-1555932450-31a8aec2adf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBicmVhZCUyMGZyZXNofGVufDF8fHx8MTc2NTQ2MTg4NXww&ixlib=rb-4.1.0&q=80&w=1080' },
];

export function HomeScreen({ navigation, cartItems }: HomeScreenProps) {
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)]">
      {/* Fixed Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 flex-1">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-[var(--color-text-light)]">Deliver to</div>
              <button className="flex items-center gap-1 text-[var(--color-text)]">
                <span>Home - 123 Green Valley</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <button
            onClick={() => navigation.navigate('notifications')}
            className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center relative"
          >
            <Bell className="w-5 h-5 text-[var(--color-text)]" />
            <div className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-error)] rounded-full"></div>
          </button>
        </div>

        {/* Search Bar */}
        <button
          onClick={() => navigation.navigate('product-listing', { search: true })}
          className="w-full h-12 px-4 bg-[var(--color-background)] rounded-[12px] flex items-center gap-3 text-left"
        >
          <Search className="w-5 h-5 text-[var(--color-text-light)]" />
          <span className="text-[var(--color-text-light)]">Search for products...</span>
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Delivery Time Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-6 mt-4 p-4 bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] rounded-[16px] flex items-center gap-3"
        >
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <Zap className="w-6 h-6 text-white fill-white" />
          </div>
          <div className="flex-1">
            <div className="text-white mb-1">Delivery in 10 minutes</div>
            <div className="text-white/90 text-sm">Lightning fast delivery to your door</div>
          </div>
        </motion.div>

        {/* Banners Carousel */}
        <div className="px-6 py-6">
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            {banners.map((banner, index) => (
              <motion.button
                key={banner.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex-shrink-0 w-[320px] h-36 rounded-[20px] overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.color}`}></div>
                <img src={banner.image} alt={banner.title} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40" />
                <div className="relative z-10 h-full p-6 flex flex-col justify-center">
                  <div className="text-white text-3xl mb-1">{banner.title}</div>
                  <div className="text-white/90">{banner.subtitle}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="px-6 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[var(--color-text)]">Shop by Category</h3>
            <button
              onClick={() => navigation.navigate('category-listing')}
              className="text-[var(--color-primary)] text-sm flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.button
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => navigation.navigate('product-listing', { categoryId: category.id })}
                  className="relative p-4 bg-white rounded-[16px] shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all text-left overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${category.color} opacity-10 rounded-bl-[40px]`}></div>
                  <div className={`w-12 h-12 rounded-[12px] bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-[var(--color-text)] mb-1">{category.name}</div>
                  <div className="text-[var(--color-text-light)] text-sm">{category.items} items</div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Featured Products */}
        <div className="px-6 pb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
              <h3 className="text-[var(--color-text)]">Featured Deals</h3>
            </div>
            <button className="text-[var(--color-primary)] text-sm flex items-center gap-1">
              View All
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {featuredProducts.map((product, index) => (
              <motion.button
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigation.navigate('product-details', { product })}
                className="bg-white rounded-[16px] overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all text-left"
              >
                <div className="relative h-32 bg-[var(--color-background)]">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-[var(--color-error)] rounded-full text-white text-xs flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    {product.discount}%
                  </div>
                </div>
                <div className="p-3">
                  <div className="text-[var(--color-text)] mb-1">{product.name}</div>
                  <div className="text-[var(--color-text-light)] text-sm mb-2">{product.weight}</div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[var(--color-text)]">₹{product.price}</div>
                      <div className="text-[var(--color-text-light)] text-xs line-through">₹{product.originalPrice}</div>
                    </div>
                    <button className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center text-white text-xl">
                      +
                    </button>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Bottom Padding */}
        <div className="h-24"></div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-[var(--color-border)] px-6 py-3 flex items-center justify-around">
        <button className="flex flex-col items-center gap-1 text-[var(--color-primary)]">
          <div className="w-6 h-6 flex items-center justify-center">
            <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full"></div>
          </div>
          <span className="text-xs">Home</span>
        </button>
        <button
          onClick={() => navigation.navigate('category-listing')}
          className="flex flex-col items-center gap-1 text-[var(--color-text-light)]"
        >
          <Tag className="w-6 h-6" />
          <span className="text-xs">Categories</span>
        </button>
        <button
          onClick={() => navigation.navigate('cart')}
          className="relative flex flex-col items-center gap-1 text-[var(--color-text-light)]"
        >
          <div className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-[var(--color-error)] rounded-full flex items-center justify-center text-white text-xs">
                {cartCount}
              </div>
            )}
          </div>
          <span className="text-xs">Cart</span>
        </button>
        <button
          onClick={() => navigation.navigate('orders-history')}
          className="flex flex-col items-center gap-1 text-[var(--color-text-light)]"
        >
          <div className="w-6 h-6 border-2 border-current rounded-lg"></div>
          <span className="text-xs">Orders</span>
        </button>
        <button
          onClick={() => navigation.navigate('profile')}
          className="flex flex-col items-center gap-1 text-[var(--color-text-light)]"
        >
          <div className="w-6 h-6 rounded-full border-2 border-current"></div>
          <span className="text-xs">Profile</span>
        </button>
      </div>
    </div>
  );
}
