import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, ExternalLink } from 'lucide-react';

export default function GlassCard({ place, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 100, 
        damping: 15, 
        delay: index * 0.1 
      }}
      whileHover={{ scale: 1.02, y: -5 }}
      onClick={() => onClick(place)}
      className="glass-panel glass-panel-hover rounded-2xl overflow-hidden cursor-pointer group flex flex-row items-center p-3 gap-4"
    >
      <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0">
        <img 
          src={place.photo} 
          alt={place.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      <div className="flex flex-col flex-1 py-1 pr-2">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-display font-bold text-lg text-white line-clamp-1 leading-tight">
            {place.name}
          </h3>
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2 py-1 rounded-md">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="text-white text-xs font-bold">{place.rating}</span>
          </div>
        </div>

        <p className="text-white/60 text-sm font-medium mb-2">{place.type}</p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-auto">
          <div className="flex items-center gap-1.5 text-white/50 text-xs font-medium">
            <MapPin size={12} />
            <span className="truncate max-w-[120px]">{(place.address || '').split(',')[0]}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <span className={`w-2 h-2 rounded-full ${place.openStatus === 'Open Now' ? 'bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.6)]' : 'bg-red-400'}`} />
            <span className={place.openStatus === 'Open Now' ? 'text-green-400' : 'text-red-400'}>
              {place.openStatus}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
