import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Zap, Leaf, BadgePercent } from 'lucide-react';
import { NavigationContextType } from '../App';

interface OnboardingScreensProps {
  navigation: NavigationContextType;
}

const slides = [
  {
    icon: Zap,
    title: "Lightning Fast Delivery",
    description: "Get your groceries delivered in just 10 minutes. Fresh and fast, right to your doorstep.",
    image: "https://images.unsplash.com/photo-1758523670564-d1d6a734dc0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMGRlbGl2ZXJ5JTIwcGVyc29ufGVufDF8fHx8MTc2NTQ3MjQwNnww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-[#14B8A6] to-[#06B6D4]"
  },
  {
    icon: Leaf,
    title: "Fresh & Quality Products",
    description: "Handpicked fresh produce, dairy, and groceries sourced directly from trusted suppliers.",
    image: "https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-[#06B6D4] to-[#8B5CF6]"
  },
  {
    icon: BadgePercent,
    title: "Exclusive Offers & Deals",
    description: "Save more with amazing discounts, cashback offers, and special deals every day.",
    image: "https://images.unsplash.com/photo-1607083207685-aaf05f2c908c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXNjb3VudCUyMHNhbGUlMjBzaG9wcGluZ3xlbnwxfHx8fDE3NjU0NzIyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-[#8B5CF6] to-[#14B8A6]"
  }
];

export function OnboardingScreens({ navigation }: OnboardingScreensProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigation.navigate('login');
    }
  };

  const handleSkip = () => {
    navigation.navigate('login');
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Skip Button */}
      <div className="absolute top-6 right-6 z-10">
        <button
          onClick={handleSkip}
          className="px-4 py-2 text-[var(--color-text-light)] hover:text-[var(--color-primary)] transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            {/* Image Section */}
            <div className={`relative h-[55%] bg-gradient-to-br ${slide.gradient} overflow-hidden`}>
              <div className="absolute inset-0 bg-black/10"></div>
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover mix-blend-overlay"
              />
              
              {/* Floating Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              >
                <div className="w-28 h-28 bg-white rounded-[28px] flex items-center justify-center shadow-2xl">
                  <Icon className="w-16 h-16 text-[#14B8A6]" strokeWidth={2} />
                </div>
              </motion.div>
            </div>

            {/* Text Content */}
            <div className="flex-1 px-6 pt-12 pb-8 flex flex-col">
              <div className="flex-1">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-[var(--color-text)] mb-4"
                >
                  {slide.title}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-[var(--color-text-light)] leading-relaxed"
                >
                  {slide.description}
                </motion.p>
              </div>

              {/* Dots Indicator */}
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {slides.map((_, index) => (
                    <motion.div
                      key={index}
                      className={`h-2 rounded-full transition-all ${
                        index === currentSlide
                          ? 'w-8 bg-[var(--color-primary)]'
                          : 'w-2 bg-[var(--color-border)]'
                      }`}
                      layout
                    />
                  ))}
                </div>

                {/* Next Button */}
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNext}
                  className="w-14 h-14 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
