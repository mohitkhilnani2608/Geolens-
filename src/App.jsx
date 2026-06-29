import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

import Earth from './components/Earth/Earth';
import FloatingSearch from './components/Search/FloatingSearch';
import CinematicMap from './components/Map/CinematicMap';
import GoogleMapComponent from './components/Map/Map';
import GlassCard from './components/Results/GlassCard';
import DetailsPanel from './components/Results/DetailsPanel';
import CategoriesPanel from './components/Categories/CategoriesPanel';
import { getFilteredMockPlaces, mockCities } from './utils/mockData';
import { geocodeLocation, searchRealTimePlaces, searchRealTimePlacesGeneric } from './utils/searchService';

import './App.css';

export default function App() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const isGoogleMapsEnabled = apiKey && apiKey !== 'YOUR_GOOGLE_MAPS_API_KEY_HERE' && apiKey.trim() !== '';

  const [appState, setAppState] = useState('space');
  const [searchQuery, setSearchQuery] = useState('');
  const [places, setPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [mapCenter, setMapCenter] = useState(mockCities.thane);

  // Parse shared URL coordinates and query parameters at mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const lat = parseFloat(params.get('lat'));
    const lng = parseFloat(params.get('lng'));
    const placeName = params.get('place');

    if (!isNaN(lat) && !isNaN(lng)) {
      const shareCenter = { lat, lng, name: placeName || 'Shared Location' };
      setMapCenter(shareCenter);
      setAppState('map');
      
      const fetchInitial = async () => {
        const searchQueryVal = placeName || 'restaurant';
        const results = await searchRealTimePlacesGeneric(shareCenter, searchQueryVal);
        setPlaces(results);
        setSearchQuery(searchQueryVal);
        
        // If they shared a specific place name, try to auto-select the closest matching result
        if (placeName && results.length > 0) {
          setSelectedPlace(results[0]);
        }
      };
      fetchInitial();
    }
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    
    return () => {
      lenis.destroy();
    };
  }, []);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    setAppState('zoom');
    
    // Attempt real-time geocoding
    const resolvedCenter = await geocodeLocation(query);
    if (resolvedCenter) {
      setMapCenter(resolvedCenter);
    } else {
      // Fallback local city mapping
      const qLower = query.toLowerCase();
      let detectedCenter = mockCities.thane;
      if (qLower.includes('new york') || qLower.includes('ny') || qLower.includes('manhattan')) {
        detectedCenter = mockCities.new_york;
      } else if (qLower.includes('tokyo') || qLower.includes('shibuya') || qLower.includes('harajuku')) {
        detectedCenter = mockCities.tokyo;
      } else if (qLower.includes('london') || qLower.includes('westminster')) {
        detectedCenter = mockCities.london;
      } else if (qLower.includes('thane')) {
        detectedCenter = mockCities.thane;
      }
      setMapCenter(detectedCenter);
    }
    
    // After 2.5 seconds of zooming the 3D Earth, transition to Categories
    setTimeout(() => {
      setAppState('categories');
    }, 2500);
  };

  const handleCategorySelect = async (categoryId) => {
    setSelectedCategory(categoryId);
    setAppState('map');

    if (!isGoogleMapsEnabled) {
      // Free-tier OpenStreetMap real-time search
      const realTimeResults = await searchRealTimePlaces(mapCenter, categoryId, searchQuery);
      if (realTimeResults && realTimeResults.length > 0) {
        setPlaces(realTimeResults);
        return;
      }
      
      // Fallback to local mock data if offline or no OSM results
      const rawResults = getFilteredMockPlaces(mapCenter, searchQuery, categoryId);
      const mappedResults = rawResults.map(p => ({
        ...p,
        placeId: p.place_id,
        photo: p.photoUrl,
        address: p.formatted_address || p.vicinity,
        openStatus: p.isOpen ? 'Open Now' : 'Closed',
        type: p.types[0]?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        coordinates: p.geometry.location,
        hours: p.isOpen ? '9:00 AM - 10:00 PM' : 'Closed',
        phone: p.formatted_phone_number,
        verified: p.rating > 4.5
      }));
      setPlaces(mappedResults);
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-background text-foreground selection:bg-primary/30">
      
      <AnimatePresence>
        {(appState === 'space' || appState === 'zoom' || appState === 'categories') && (
          <motion.div 
            className="absolute inset-0 z-0"
            initial={{ scale: 1, opacity: 0 }}
            animate={{ 
              scale: appState === 'space' ? 1 : 5, 
              opacity: 1,
              y: appState === 'space' ? '0%' : '50%'
            }}
            exit={{ opacity: 0, scale: 6 }}
            transition={{ duration: 2.5, ease: [0.645, 0.045, 0.355, 1.000] }}
          >
            <Suspense fallback={<div className="absolute inset-0 bg-background flex items-center justify-center text-white/50">Loading Universe...</div>}>
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <Earth zoomProgress={appState !== 'space'} />
              </Canvas>
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {appState === 'space' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="absolute inset-0 z-10"
          >
            <FloatingSearch onSearch={handleSearch} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {appState === 'categories' && (
          <CategoriesPanel onSelectCategory={handleCategorySelect} />
        )}
      </AnimatePresence>

      {isGoogleMapsEnabled ? (
        <GoogleMapComponent
          isVisible={appState === 'map'}
          center={mapCenter}
          places={places}
          selectedPlace={selectedPlace}
          onPlaceSelect={setSelectedPlace}
          onPlacesSearchUpdate={setPlaces}
          apiKey={apiKey}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
        />
      ) : (
        <CinematicMap 
          isVisible={appState === 'map'} 
          center={mapCenter} 
          places={places} 
          onPlaceSelect={setSelectedPlace} 
          selectedPlace={selectedPlace}
          onPlacesSearchUpdate={setPlaces}
          onMapCenterChange={setMapCenter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      )}

      <AnimatePresence>
        {appState === 'map' && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.5 }}
            className="absolute right-6 top-6 bottom-6 w-80 md:w-96 z-40 flex flex-col gap-4 overflow-y-auto hidden-scrollbar pointer-events-none"
          >
            <div className="pointer-events-auto space-y-4 pb-20 pt-16">
              {places.map((place, idx) => (
                <GlassCard 
                  key={place.placeId} 
                  place={place} 
                  index={idx}
                  onClick={(p) => setSelectedPlace(p)}
                />
              ))}
              {places.length === 0 && (
                <div className="glass-panel p-6 rounded-2xl text-center text-white/60">
                  No places found in this area for this category.
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <DetailsPanel 
        place={selectedPlace} 
        onClose={() => setSelectedPlace(null)} 
      />
      
      <AnimatePresence>
        {appState === 'map' && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute top-6 left-6 z-50 glass-panel glass-panel-hover px-6 py-2 rounded-full font-bold text-sm tracking-wider text-white flex items-center gap-2 pointer-events-auto"
            onClick={() => {
              setAppState('space');
              setSelectedPlace(null);
            }}
          >
            ← Back to Space
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
