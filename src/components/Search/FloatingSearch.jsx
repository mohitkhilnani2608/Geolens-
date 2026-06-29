import React, { useState } from 'react';
import { Search, MapPin, Navigation, ArrowRight } from 'lucide-react';

export default function FloatingSearch({ onSearch }) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl px-6">
      <div className="flex flex-col items-center justify-center space-y-8">
        
        {/* Brand Header */}
        <div className="text-center space-y-4 animate-float">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40 text-glow">
            GeoLens
          </h1>
          <p className="text-lg md:text-xl font-medium text-white/70 tracking-wide">
            Discover the world. Cinematically.
          </p>
        </div>

        {/* Search Input */}
        <form 
          onSubmit={handleSubmit}
          className={`relative w-full transition-all duration-500 ease-out ${
            isFocused ? 'scale-[1.02]' : 'scale-100'
          }`}
        >
          <div className="relative glass-panel rounded-full overflow-hidden p-2 flex items-center shadow-glass-lg group hover:border-white/30 transition-colors">
            <div className="pl-6 pr-4 text-white/50 group-hover:text-white/80 transition-colors">
              <Search size={24} />
            </div>
            
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="India → Maharashtra → Mumbai → Bandra → Restaurants"
              className="w-full bg-transparent border-none outline-none text-white text-lg placeholder-white/30 font-sans tracking-wide py-4"
            />
            
            <button 
              type="submit"
              className="bg-primary hover:bg-primary-hover text-white rounded-full p-4 transition-all duration-300 hover:shadow-glow transform hover:scale-105 active:scale-95 flex items-center justify-center mr-1"
            >
              <ArrowRight size={24} />
            </button>
          </div>
          
          {/* Subtle glow effect behind search */}
          <div className="absolute inset-0 -z-10 bg-primary/20 blur-[100px] rounded-full" />
        </form>

        {/* Quick Suggestions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-4 opacity-80">
          {['Mumbai Restaurants', 'Pune Cafes', 'Vashi Malls'].map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => { setQuery(suggestion); onSearch(suggestion); }}
              className="px-5 py-2 rounded-full glass-panel glass-panel-hover text-sm font-medium text-white/80 flex items-center gap-2 transition-all hover:-translate-y-1"
            >
              <MapPin size={14} />
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
