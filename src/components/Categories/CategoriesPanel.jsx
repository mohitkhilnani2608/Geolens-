import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Coffee, ShoppingBag, Hospital, TreePine, Landmark } from 'lucide-react';

const categories = [
  { id: 'restaurant', name: 'Restaurants', icon: Utensils, color: 'text-orange-400' },
  { id: 'cafe', name: 'Cafes', icon: Coffee, color: 'text-amber-600' },
  { id: 'shopping_mall', name: 'Malls', icon: ShoppingBag, color: 'text-pink-400' },
  { id: 'hospital', name: 'Hospitals', icon: Hospital, color: 'text-red-400' },
  { id: 'park', name: 'Parks', icon: TreePine, color: 'text-green-400' },
  { id: 'bank', name: 'Banks', icon: Landmark, color: 'text-blue-400' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 200, damping: 15 } }
};

export default function CategoriesPanel({ onSelectCategory }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/40 backdrop-blur-md">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl md:text-5xl font-bold text-white mb-12 tracking-tight drop-shadow-lg"
      >
        What are you looking for?
      </motion.h2>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl px-6 w-full"
      >
        {categories.map((cat) => (
          <motion.button
            key={cat.id}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelectCategory(cat.id)}
            className="glass-panel glass-panel-hover flex flex-col items-center justify-center gap-4 p-8 rounded-3xl group border border-white/10"
          >
            <div className={`p-4 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors ${cat.color}`}>
              <cat.icon size={48} strokeWidth={1.5} />
            </div>
            <span className="text-xl font-medium text-white/90 tracking-wide">{cat.name}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
}
