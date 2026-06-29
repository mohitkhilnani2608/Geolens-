import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, Navigation, Share2, MapPin, Compass, RefreshCw, Check, Landmark, Utensils, Coffee, ShoppingBag, Hospital, TreePine } from 'lucide-react';
import { searchRealTimePlacesGeneric, geocodeLocation } from '../../utils/searchService';

// Category icons and colors mapping
const categories = [
  { id: 'restaurant', name: 'Restaurants', icon: Utensils, color: 'bg-orange-500' },
  { id: 'cafe', name: 'Cafes', icon: Coffee, color: 'bg-amber-600' },
  { id: 'shopping_mall', name: 'Malls', icon: ShoppingBag, color: 'bg-pink-500' },
  { id: 'hospital', name: 'Hospitals', icon: Hospital, color: 'bg-red-500' },
  { id: 'park', name: 'Parks', icon: TreePine, color: 'bg-green-500' },
  { id: 'bank', name: 'Banks', icon: Landmark, color: 'bg-blue-500' },
  { id: 'atm', name: 'ATMs', icon: Compass, color: 'bg-teal-500' },
];

export default function CinematicMap({ 
  center, 
  places, 
  onPlaceSelect, 
  isVisible, 
  selectedPlace,
  onPlacesSearchUpdate,
  onMapCenterChange,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersLayerRef = useRef(null);
  
  const [query, setQuery] = useState(searchQuery || '');
  const [loading, setLoading] = useState(false);
  const [liveLocation, setLiveLocation] = useState(null);
  const [shareSuccess, setShareSuccess] = useState(false);

  // Sync searchQuery prop changes to local input query state
  useEffect(() => {
    if (searchQuery) {
      setQuery(searchQuery);
    }
  }, [searchQuery]);

  // Leaflet initialization
  useEffect(() => {
    if (!isVisible || !mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([center?.lat || 19.2183, center?.lng || 72.9781], selectedPlace ? 16 : 13);

      // CartoDB Dark Matter tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 20,
      }).addTo(map);

      // Create a layer group for markers
      const markersLayer = L.layerGroup().addTo(map);
      markersLayerRef.current = markersLayer;

      mapInstanceRef.current = map;

      // Small delay to invalidate size, Leaflet needs this when rendered inside relative animated divs
      setTimeout(() => {
        map.invalidateSize();
      }, 200);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersLayerRef.current = null;
      }
    };
  }, [isVisible]);

  // Pan to center changes
  useEffect(() => {
    if (mapInstanceRef.current && center && !selectedPlace) {
      const lat = center.lat;
      const lng = center.lng;
      
      const currentCenter = mapInstanceRef.current.getCenter();
      const dist = Math.sqrt(Math.pow(currentCenter.lat - lat, 2) + Math.pow(currentCenter.lng - lng, 2));
      if (dist > 0.002) {
        mapInstanceRef.current.setView([lat, lng], 13, {
          animate: true,
          duration: 1.5
        });
      }
    }
  }, [center, selectedPlace]);

  // Focus on selected place
  useEffect(() => {
    if (mapInstanceRef.current && selectedPlace?.coordinates) {
      const { lat, lng } = selectedPlace.coordinates;
      mapInstanceRef.current.setView([lat, lng], 16, {
        animate: true,
        duration: 1.2
      });
    }
  }, [selectedPlace]);

  // Update Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    // Add search result markers
    places.forEach((place) => {
      if (!place.coordinates) return;
      const { lat, lng } = place.coordinates;

      const typeLower = (place.type || '').toLowerCase();
      let markerColor = '#a855f7'; // Purple
      if (typeLower.includes('rest') || typeLower.includes('food') || typeLower.includes('dine')) markerColor = '#f97316'; // Orange
      else if (typeLower.includes('cafe') || typeLower.includes('coffee')) markerColor = '#d97706'; // Amber
      else if (typeLower.includes('mall') || typeLower.includes('shop') || typeLower.includes('store')) markerColor = '#ec4899'; // Pink
      else if (typeLower.includes('hosp') || typeLower.includes('med') || typeLower.includes('clinic')) markerColor = '#ef4444'; // Red
      else if (typeLower.includes('park') || typeLower.includes('garden') || typeLower.includes('forest')) markerColor = '#22c55e'; // Green
      else if (typeLower.includes('bank') || typeLower.includes('finance') || typeLower.includes('atm')) markerColor = '#3b82f6'; // Blue

      const isSelected = selectedPlace?.placeId === place.placeId;
      const size = isSelected ? 42 : 32;
      const borderClass = isSelected ? 'border-primary border-4 scale-110 shadow-[0_0_15px_#6366f1]' : 'border-white';

      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="relative flex flex-col items-center justify-center transform transition-all duration-300" style="width: ${size}px; height: ${size}px;">
            <div class="w-8 h-8 rounded-full flex items-center justify-center shadow-lg border-2 ${borderClass} cursor-pointer transition-all hover:scale-110" style="background-color: ${markerColor};">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-white"><circle cx="12" cy="10" r="3"/><path d="M12 21.7C10 18.2 6 12.8 6 10a6 6 0 1 1 12 0c0 2.8-4 8.2-6 11.7z"/></svg>
            </div>
            <div class="absolute top-8 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur-md text-white border border-white/10 px-2 py-0.5 rounded shadow-lg text-[10px] font-bold tracking-tight whitespace-nowrap pointer-events-none transition-opacity duration-200">
              ${place.name}
            </div>
          </div>
        `,
        iconSize: [size, size],
        iconAnchor: [size / 2, size]
      });

      L.marker([lat, lng], { icon: customIcon })
        .addTo(markersLayer)
        .on('click', () => {
          onPlaceSelect(place);
        });
    });

    // Add Live Location marker if available
    if (liveLocation) {
      const liveIcon = L.divIcon({
        className: 'live-location-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg z-10"></div>
            <div class="absolute w-8 h-8 bg-blue-500/40 rounded-full animate-ping"></div>
          </div>
        `,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      L.marker([liveLocation.lat, liveLocation.lng], { icon: liveIcon })
        .addTo(markersLayer);
    }
  }, [places, selectedPlace, liveLocation]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    executeSearch(query);
  };

  const executeSearch = async (searchVal) => {
    if (!searchVal.trim()) return;
    setLoading(true);

    try {
      // 1. Geocode search value first to see if it's a new region/city
      const resolvedCenter = await geocodeLocation(searchVal);
      let activeCenter = center;
      
      if (resolvedCenter) {
        const isLoc = resolvedCenter.class === 'boundary' || 
                      resolvedCenter.class === 'place' || 
                      resolvedCenter.type === 'city' || 
                      resolvedCenter.type === 'administrative' || 
                      resolvedCenter.type === 'postcode' ||
                      resolvedCenter.type === 'suburb' ||
                      resolvedCenter.type === 'village' ||
                      resolvedCenter.type === 'town';
        
        if (isLoc) {
          activeCenter = { lat: resolvedCenter.lat, lng: resolvedCenter.lng, name: resolvedCenter.name };
          onMapCenterChange(activeCenter);
        }
      }

      // 2. Fetch places near this center
      const results = await searchRealTimePlacesGeneric(activeCenter, searchVal);
      onPlacesSearchUpdate(results);
      setSearchQuery(searchVal);
      onPlaceSelect(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const newLoc = { lat, lng, name: 'My Location' };
        setLiveLocation(newLoc);
        onMapCenterChange(newLoc);
        
        // Search near user location
        const results = await searchRealTimePlacesGeneric(newLoc, 'restaurant');
        onPlacesSearchUpdate(results);
        setSelectedCategory('restaurant');
        setSearchQuery('restaurant');
        setLoading(false);
      },
      (error) => {
        console.error("Error getting location: ", error);
        alert("Unable to retrieve your location. Check browser settings.");
        setLoading(false);
      },
      { enableHighAccuracy: true }
    );
  };

  const handleShareLocation = () => {
    const shareLat = liveLocation?.lat || center?.lat || 19.2183;
    const shareLng = liveLocation?.lng || center?.lng || 72.9781;
    
    // Copy link which includes lat/lng params to launch app directly at location
    const appShareUrl = `${window.location.origin}${window.location.pathname}?lat=${shareLat}&lng=${shareLng}`;
    
    navigator.clipboard.writeText(appShareUrl).then(() => {
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 2000);
    }).catch(err => {
      console.error('Failed to copy share link: ', err);
    });
  };

  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 w-full h-full z-10 opacity-0 animate-[fadeIn_1.5s_ease-out_forwards] p-6 pr-6 md:pr-[410px] pb-24 md:pb-6 flex items-center justify-center">
      <div className="w-full h-full glass-panel overflow-hidden rounded-3xl border border-white/10 shadow-2xl relative">
        
        {/* Real-time Map Canvas */}
        <div ref={mapContainerRef} className="w-full h-full bg-slate-950 z-0" />
        
        {/* Floating Google Maps Style Panel */}
        <div className="absolute top-4 left-4 z-[1000] w-72 md:w-[380px] flex flex-col gap-2 pointer-events-auto">
          
          {/* Search bar wrapper */}
          <form 
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-2 bg-black/70 backdrop-blur-md border border-white/15 p-2 rounded-2xl shadow-xl w-full"
          >
            <div className="flex-1 flex items-center pl-2 gap-2">
              <Search className="text-white/40 shrink-0" size={18} />
              <input
                type="text"
                placeholder="Search anything near location..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent border-none text-white text-sm outline-none w-full placeholder-white/30"
              />
            </div>
            
            {/* Search actions */}
            <div className="flex items-center gap-1.5 pr-1">
              <button 
                type="submit"
                disabled={loading}
                className="p-2 bg-primary hover:bg-primary-hover text-white rounded-xl transition-all shadow-glow hover:scale-105 active:scale-95"
              >
                {loading ? <RefreshCw className="animate-spin" size={14} /> : <Search size={14} />}
              </button>
              
              <button
                type="button"
                onClick={handleLocateMe}
                title="Locate Me"
                className="p-2 bg-blue-500/20 border border-blue-500/30 text-blue-400 hover:bg-blue-500/30 rounded-xl transition-all"
              >
                <Navigation className="transform rotate-45" size={14} />
              </button>

              <button
                type="button"
                onClick={handleShareLocation}
                title="Share Location Link"
                className={`p-2 border rounded-xl transition-all ${
                  shareSuccess 
                    ? 'bg-green-500/20 border-green-500/30 text-green-400' 
                    : 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10'
                }`}
              >
                {shareSuccess ? <Check size={14} /> : <Share2 size={14} />}
              </button>
            </div>
          </form>

          {/* Quick Scrollable Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 hidden-scrollbar pointer-events-auto select-none">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    executeSearch(cat.name);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                    isSelected 
                      ? 'bg-primary border-primary text-white shadow-glow' 
                      : 'bg-black/60 border-white/10 text-white/70 hover:bg-black/80 hover:text-white'
                  }`}
                >
                  <Icon size={12} className={isSelected ? 'text-white' : 'text-white/60'} />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* CSS blend overlay */}
        <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-3xl z-30" />
      </div>
    </div>
  );
}
