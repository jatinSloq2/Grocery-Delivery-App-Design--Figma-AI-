import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Search, SlidersHorizontal, Percent, Plus } from 'lucide-react';
import { NavigationContextType } from '../App';

interface ProductListingScreenProps {
  navigation: NavigationContextType;
}

const products = [
  { id: 1, name: 'Fresh Tomatoes', weight: '500g', price: 32, originalPrice: 45, discount: 29, rating: 4.5, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 2, name: 'Fresh Onions', weight: '1kg', price: 28, originalPrice: 35, discount: 20, rating: 4.2, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 3, name: 'Green Capsicum', weight: '250g', price: 45, originalPrice: 60, discount: 25, rating: 4.7, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 4, name: 'Fresh Potatoes', weight: '1kg', price: 24, originalPrice: 30, discount: 20, rating: 4.3, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 5, name: 'Fresh Carrots', weight: '500g', price: 38, originalPrice: 50, discount: 24, rating: 4.6, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 6, name: 'Fresh Spinach', weight: '250g', price: 20, originalPrice: 25, discount: 20, rating: 4.4, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 7, name: 'Mixed Fruits', weight: '1kg', price: 180, originalPrice: 250, discount: 28, rating: 4.8, image: 'https://images.unsplash.com/photo-1718361085042-5bdc62653bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdHMlMjBiYXNrZXQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjU0NzI0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 8, name: 'Fresh Apples', weight: '1kg', price: 165, originalPrice: 220, discount: 25, rating: 4.7, image: 'https://images.unsplash.com/photo-1718361085042-5bdc62653bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdHMlMjBiYXNrZXQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjU0NzI0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

export function ProductListingScreen({ navigation }: ProductListingScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const categoryName = navigation.navigationData?.categoryName || 'Products';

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
          <h2 className="text-[var(--color-text)] flex-1">{categoryName}</h2>
          <button className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-[var(--color-text)]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--color-text-light)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full h-12 pl-12 pr-4 bg-[var(--color-background)] border-2 border-[var(--color-border)] rounded-[12px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="bg-white px-6 py-3 border-b border-[var(--color-border)]">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          <button className="px-4 py-2 bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white rounded-full text-sm flex-shrink-0">
            All
          </button>
          <button className="px-4 py-2 bg-[var(--color-background)] text-[var(--color-text)] rounded-full text-sm flex-shrink-0 hover:bg-[var(--color-border)] transition-colors">
            Price: Low to High
          </button>
          <button className="px-4 py-2 bg-[var(--color-background)] text-[var(--color-text)] rounded-full text-sm flex-shrink-0 hover:bg-[var(--color-border)] transition-colors">
            Top Rated
          </button>
          <button className="px-4 py-2 bg-[var(--color-background)] text-[var(--color-text)] rounded-full text-sm flex-shrink-0 hover:bg-[var(--color-border)] transition-colors">
            On Sale
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="grid grid-cols-2 gap-3">
          {products.map((product, index) => (
            <motion.button
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigation.navigate('product-details', { product })}
              className="bg-white rounded-[16px] overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all text-left"
            >
              <div className="relative h-36 bg-[var(--color-background)]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                {product.discount > 0 && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-[var(--color-error)] rounded-full text-white text-xs flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    {product.discount}%
                  </div>
                )}
              </div>
              <div className="p-3">
                <div className="text-[var(--color-text)] mb-1">{product.name}</div>
                <div className="text-[var(--color-text-light)] text-sm mb-2">{product.weight}</div>
                
                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(product.rating)
                            ? 'text-[#F59E0B]'
                            : 'text-[var(--color-border)]'
                        }`}
                      >
                        ★
                      </div>
                    ))}
                  </div>
                  <span className="text-[var(--color-text-light)] text-xs">
                    {product.rating}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[var(--color-text)]">₹{product.price}</div>
                    {product.originalPrice > product.price && (
                      <div className="text-[var(--color-text-light)] text-xs line-through">
                        ₹{product.originalPrice}
                      </div>
                    )}
                  </div>
                  <button className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center text-white shadow-md hover:shadow-lg transition-shadow">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
