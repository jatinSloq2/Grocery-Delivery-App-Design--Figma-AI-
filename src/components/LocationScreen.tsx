import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Search, Home, Briefcase, Heart } from 'lucide-react';
import { NavigationContextType } from '../App';

interface LocationScreenProps {
  navigation: NavigationContextType;
}

const savedAddresses = [
  { id: 1, type: 'home', label: 'Home', address: '123 Green Valley, Apartment 4B, Bangalore', icon: Home },
  { id: 2, type: 'work', label: 'Work', address: 'Tech Park, Building C, 5th Floor, Electronic City', icon: Briefcase },
  { id: 3, type: 'other', label: 'Mom\'s Place', address: '45 Riverside Avenue, Near City Mall', icon: Heart },
];

export function LocationScreen({ navigation }: LocationScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSelectAddress = () => {
    navigation.navigate('home');
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h2 className="text-[var(--color-text)] mb-2">Select Delivery Location</h2>
          <p className="text-[var(--color-text-light)]">
            Choose a location to start shopping
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[var(--color-text-light)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for area, street name..."
            className="w-full h-14 pl-12 pr-4 bg-[var(--color-background)] border-2 border-[var(--color-border)] rounded-[14px] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none transition-colors"
          />
        </motion.div>
      </div>

      {/* Current Location Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="px-6 mb-6"
      >
        <button className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-[#14B8A6]/10 to-[#06B6D4]/10 border-2 border-[var(--color-primary)]/20 rounded-[16px] hover:border-[var(--color-primary)] transition-all">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#06B6D4] flex items-center justify-center">
            <Navigation className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 text-left">
            <div className="text-[var(--color-text)] mb-1">Use Current Location</div>
            <div className="text-[var(--color-text-light)] text-sm">Enable location for accurate delivery</div>
          </div>
        </button>
      </motion.div>

      {/* Saved Addresses */}
      <div className="flex-1 px-6 overflow-y-auto">
        <h4 className="text-[var(--color-text)] mb-4">Saved Addresses</h4>
        
        <div className="space-y-3">
          {savedAddresses.map((address, index) => {
            const Icon = address.icon;
            return (
              <motion.button
                key={address.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                onClick={handleSelectAddress}
                className="w-full flex items-start gap-4 p-4 bg-white border-2 border-[var(--color-border)] rounded-[16px] hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-soft)] transition-all text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[var(--color-primary)]" />
                </div>
                <div className="flex-1">
                  <div className="text-[var(--color-text)] mb-1">{address.label}</div>
                  <div className="text-[var(--color-text-light)] text-sm leading-relaxed">
                    {address.address}
                  </div>
                </div>
                <MapPin className="w-5 h-5 text-[var(--color-text-light)] flex-shrink-0 mt-1" />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Add New Address */}
      <div className="px-6 py-6 border-t border-[var(--color-border)]">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="w-full h-14 border-2 border-dashed border-[var(--color-primary)] rounded-[14px] text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 transition-colors flex items-center justify-center gap-2"
        >
          <MapPin className="w-5 h-5" />
          <span>Add New Address</span>
        </motion.button>
      </div>
    </div>
  );
}
