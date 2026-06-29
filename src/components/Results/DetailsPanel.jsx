import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, MapPin, Phone, Globe, Clock, Navigation, Share2, Check } from 'lucide-react';

const actionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { type: "spring", stiffness: 300, damping: 20 } 
  }
};

export default function DetailsPanel({ place, onClose }) {
  const [shareSuccess, setShareSuccess] = useState(false);

  const handleGetDirections = () => {
    if (!place?.coordinates) return;
    const { lat, lng } = place.coordinates;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(directionsUrl, '_blank');
  };

  const handleSharePlace = () => {
    if (!place?.coordinates) return;
    const { lat, lng } = place.coordinates;
    const name = place.name || '';
    const shareUrl = `${window.location.origin}${window.location.pathname}?lat=${lat}&lng=${lng}&place=${encodeURIComponent(name)}`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 2000);
    }).catch(err => {
      console.error('Failed to copy place link: ', err);
    });
  };
  return (
    <AnimatePresence>
      {place && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="absolute top-0 right-0 h-full w-full md:w-[450px] z-50 glass-panel border-r-0 border-t-0 border-b-0 rounded-l-3xl overflow-y-auto hidden-scrollbar"
        >
          {/* Close Button */}
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="absolute top-6 right-6 z-10 bg-black/40 hover:bg-black/60 backdrop-blur-md p-2 rounded-full text-white/80 hover:text-white transition-colors"
          >
            <X size={20} />
          </motion.button>

          {/* Hero Image */}
          <div className="relative h-72 w-full">
            <motion.img 
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              src={place.photo} 
              alt={place.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
            
            <div className="absolute bottom-6 left-6 right-6">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2 mb-2"
              >
                <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                  {place.type}
                </span>
                {place.verified && (
                  <span className="px-3 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 text-primary-light rounded-full text-xs font-bold uppercase tracking-wider">
                    Verified
                  </span>
                )}
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-display font-bold text-white leading-tight"
              >
                {place.name}
              </motion.h2>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            
            {/* Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-between bg-white/5 border border-white/10 rounded-2xl p-4"
            >
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1 text-yellow-400 font-bold text-xl">
                  {place.rating} <Star size={18} className="fill-yellow-400" />
                </div>
                <span className="text-xs font-medium text-white/50">{place.reviews?.length || '400+'} Reviews</span>
              </div>
              
              <div className="w-px h-10 bg-white/10" />
              
              <div className="flex flex-col items-center gap-1">
                <div className="text-xl font-bold text-white">
                  $$
                </div>
                <span className="text-xs font-medium text-white/50">Price</span>
              </div>

              <div className="w-px h-10 bg-white/10" />

              <div className="flex flex-col items-center gap-1">
                <div className={`text-sm font-bold ${place.openStatus === 'Open Now' ? 'text-green-400' : 'text-red-400'}`}>
                  {place.openStatus}
                </div>
                <span className="text-xs font-medium text-white/50">Status</span>
              </div>
            </motion.div>

            {/* Info List */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } }
              }}
              className="space-y-4"
            >
              <motion.div variants={actionVariants} className="flex items-start gap-4 text-white/80 group">
                <MapPin className="text-primary mt-0.5 group-hover:text-primary-light transition-colors shrink-0" size={20} />
                <p className="text-sm font-medium leading-relaxed">{place.address}</p>
              </motion.div>

              <motion.div variants={actionVariants} className="flex items-start gap-4 text-white/80 group">
                <Clock className="text-primary mt-0.5 group-hover:text-primary-light transition-colors shrink-0" size={20} />
                <p className="text-sm font-medium leading-relaxed">{place.hours}</p>
              </motion.div>

              {place.phone && (
                <motion.div variants={actionVariants} className="flex items-start gap-4 text-white/80 group">
                  <Phone className="text-primary mt-0.5 group-hover:text-primary-light transition-colors shrink-0" size={20} />
                  <p className="text-sm font-medium leading-relaxed">{place.phone}</p>
                </motion.div>
              )}
            </motion.div>

            {/* Actions */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.7 } }
              }}
              className="flex flex-col gap-3 pt-4 border-t border-white/10"
            >
              <motion.button 
                variants={actionVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGetDirections}
                className="w-full py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-glow relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-white/20 w-0 group-hover:w-full transition-all duration-300 ease-out" />
                <Navigation size={18} className="relative z-10" />
                <span className="relative z-10">Get Directions</span>
              </motion.button>

              <motion.button 
                variants={actionVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSharePlace}
                className={`w-full py-4 font-bold rounded-xl flex items-center justify-center gap-2 transition-colors border ${
                  shareSuccess 
                    ? 'bg-green-500/20 border-green-500/30 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.2)]' 
                    : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                }`}
              >
                {shareSuccess ? <Check size={18} /> : <Share2 size={18} />}
                <span>{shareSuccess ? 'Link Copied!' : 'Share Place'}</span>
              </motion.button>
              
              {place.website && (
                <motion.a 
                  href={place.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={actionVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors border border-white/10"
                >
                  <Globe size={18} />
                  Visit Website
                </motion.a>
              )}

              {place.phone && (
                <motion.a 
                  href={`tel:${place.phone}`}
                  variants={actionVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors border border-white/10"
                >
                  <Phone size={18} />
                  Call Now
                </motion.a>
              )}
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
