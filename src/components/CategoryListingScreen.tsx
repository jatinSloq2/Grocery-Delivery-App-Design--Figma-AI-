import { motion } from 'motion/react';
import { ChevronLeft, Apple, Milk, Coffee, Cookie, Pizza, Droplet, Baby, Home as HomeIcon, Leaf, Fish, IceCream, UtensilsCrossed } from 'lucide-react';
import { NavigationContextType } from '../App';

interface CategoryListingScreenProps {
  navigation: NavigationContextType;
}

const allCategories = [
  { id: 1, name: 'Fruits & Vegetables', icon: Apple, color: 'from-[#10B981] to-[#059669]', items: 150, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 2, name: 'Dairy & Eggs', icon: Milk, color: 'from-[#14B8A6] to-[#0D9488]', items: 85, image: 'https://images.unsplash.com/photo-1621458472871-d8b6a409aba1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMHByb2R1Y3RzJTIwbWlsa3xlbnwxfHx8fDE3NjU0NzIzODV8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 3, name: 'Bakery & Bread', icon: Coffee, color: 'from-[#F59E0B] to-[#D97706]', items: 120, image: 'https://images.unsplash.com/photo-1555932450-31a8aec2adf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWtlcnklMjBicmVhZCUyMGZyZXNofGVufDF8fHx8MTc2NTQ2MTg4NXww&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 4, name: 'Snacks & Munchies', icon: Cookie, color: 'from-[#8B5CF6] to-[#7C3AED]', items: 200, image: 'https://images.unsplash.com/photo-1762417582386-611a7f85ea63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmFja3MlMjBjaGlwcyUyMGZvb2R8ZW58MXx8fHwxNzY1Mzk0MDc3fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 5, name: 'Instant & Frozen', icon: Pizza, color: 'from-[#06B6D4] to-[#0891B2]', items: 95, image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 6, name: 'Beverages', icon: Droplet, color: 'from-[#3B82F6] to-[#2563EB]', items: 145, image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 7, name: 'Baby Care', icon: Baby, color: 'from-[#EC4899] to-[#DB2777]', items: 68, image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 8, name: 'Home & Kitchen', icon: HomeIcon, color: 'from-[#6366F1] to-[#4F46E5]', items: 180, image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 9, name: 'Organic & Healthy', icon: Leaf, color: 'from-[#84CC16] to-[#65A30D]', items: 92, image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 10, name: 'Meat & Seafood', icon: Fish, color: 'from-[#EF4444] to-[#DC2626]', items: 75, image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 11, name: 'Ice Cream & Desserts', icon: IceCream, color: 'from-[#F472B6] to-[#EC4899]', items: 58, image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
  { id: 12, name: 'Ready to Cook', icon: UtensilsCrossed, color: 'from-[#F97316] to-[#EA580C]', items: 110, image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080' },
];

export function CategoryListingScreen({ navigation }: CategoryListingScreenProps) {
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
          <h2 className="text-[var(--color-text)]">All Categories</h2>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="grid grid-cols-1 gap-4">
          {allCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => navigation.navigate('product-listing', { categoryId: category.id, categoryName: category.name })}
                className="relative h-24 bg-white rounded-[20px] overflow-hidden shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all"
              >
                {/* Background gradient and image */}
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-10`}></div>
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="absolute right-0 top-0 h-full w-32 object-cover opacity-20"
                />
                
                {/* Content */}
                <div className="relative z-10 h-full px-6 flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-[14px] bg-gradient-to-br ${category.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-[var(--color-text)] mb-1">{category.name}</div>
                    <div className="text-[var(--color-text-light)] text-sm">{category.items} products</div>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-[var(--color-text-light)] rotate-180" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
