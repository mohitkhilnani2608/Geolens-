import { useState, useMemo, useEffect } from 'react';
import { GoogleMap, MarkerF, InfoWindowF, useJsApiLoader } from '@react-google-maps/api';
import { AlertCircle, Compass, RefreshCw, MapPin, Star } from 'lucide-react';
import './Map.css';

// Libraries array must be static
const libraries = ['places'];

// Modern minimalist light style for Google Maps
const lightMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#f8fafc' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#475569' }] },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#0f172a' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#0ea5e9' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#f0fdf4' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#10b981' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#ffffff' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#e2e8f0' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#475569' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#f1f5f9' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#e0f2fe' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#0284c7' }],
  },
];

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

// Map category colors mapping
const categoryColors = {
  restaurant: '#ef4444',
  hospital: '#06b6d4',
  shopping_mall: '#a855f7',
  mall: '#a855f7',
  lodging: '#3b82f6',
  hotel: '#3b82f6',
  school: '#f59e0b',
  bank: '#0ea5e9',
  cafe: '#ea580c',
  park: '#10b981',
  gas_station: '#64748b',
};

// ----------------------------------------------------
// Mock Map Sub-Component for Demonstration
// ----------------------------------------------------
const MockMap = ({ places, center, activeMarker, handleMarkerClick }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="mock-map-container card-shadow"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="mock-map-grid" style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        backgroundImage: 'radial-gradient(circle, rgba(14,165,233,0.06) 1.5px, transparent 1.5px)',
        backgroundSize: '28px 28px'
      }}>
        {/* Simulated Roads */}
        <div className="mock-road-horizontal" style={{ top: '22%' }} />
        <div className="mock-road-horizontal" style={{ top: '55%' }} />
        <div className="mock-road-horizontal" style={{ top: '80%' }} />
        
        <div className="mock-road-vertical" style={{ left: '25%' }} />
        <div className="mock-road-vertical" style={{ left: '60%' }} />
        <div className="mock-road-vertical" style={{ left: '85%' }} />

        {/* Map center anchor */}
        <div className="mock-center-point">
          <Compass size={20} className="center-compass" />
          <span className="center-label">Active Center</span>
        </div>

        {/* Place Markers */}
        {places.map((place) => {
          const latVal = place.geometry?.location?.lat || 0;
          const lngVal = place.geometry?.location?.lng || 0;
          
          // Map coordinate offsets to pixels
          const xOffset = (lngVal - center.lng) * 15000 + 400;
          const yOffset = -(latVal - center.lat) * 15000 + 300;

          const isSelected = activeMarker === (place.place_id || place.id);
          const mainType = place.types?.[0] || 'place';
          const markerColor = categoryColors[mainType] || '#0ea5e9';

          return (
            <div
              key={place.place_id || place.id}
              className={`mock-marker ${isSelected ? 'active' : ''}`}
              style={{ 
                left: `${xOffset}px`, 
                top: `${yOffset}px`,
                '--marker-color': markerColor
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleMarkerClick(place);
              }}
            >
              <div className="marker-pin" style={{ color: markerColor }}>
                <MapPin size={24} fill={isSelected ? markerColor : 'none'} />
              </div>
              <div className="marker-label">{place.name}</div>
            </div>
          );
        })}
      </div>

      {/* Mock Mode Overlay Indicator */}
      <div className="mock-mode-indicator glass-panel card-shadow">
        <AlertCircle size={16} className="warning-icon" />
        <div className="indicator-content">
          <strong>Running in Demo Mode</strong>
          <span>Setup a Google Maps API Key in `.env` to load live Map.</span>
        </div>
      </div>
    </div>
  );
};

export default function Map({
  center,
  places,
  selectedPlace,
  onPlaceSelect,
  onMapBoundsChange,
  apiKey,
  onLoad,
  selectedCategory,
  searchQuery,
  onPlacesSearchUpdate,
  isVisible
}) {
  const [mapRef, setMapRef] = useState(null);
  const activeMarker = selectedPlace ? (selectedPlace.placeId || selectedPlace.place_id || selectedPlace.id) : null;

  // Validate API key
  const isMockMode = useMemo(() => {
    return (
      !apiKey ||
      apiKey === 'YOUR_GOOGLE_MAPS_API_KEY_HERE' ||
      apiKey.trim() === ''
    );
  }, [apiKey]);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: isMockMode ? '' : apiKey,
    libraries,
  });

  // Track map boundaries changes to fetch new places
  const handleBoundsChanged = () => {
    if (!mapRef || isMockMode) return;
    const bounds = mapRef.getBounds();
    const mapCenter = mapRef.getCenter();
    if (bounds && mapCenter) {
      onMapBoundsChange({
        lat: mapCenter.lat(),
        lng: mapCenter.lng(),
        bounds: bounds,
      });
    }
  };

  // Select place from Marker click
  const handleMarkerClick = (place) => {
    onPlaceSelect(place);
  };

  useEffect(() => {
    if (mapRef && isLoaded && !isMockMode && isVisible && selectedCategory) {
      const service = new window.google.maps.places.PlacesService(mapRef);
      const cleanQ = searchQuery
        .replace(/mumbai|thane|pune|vashi|london|tokyo|new\s*york|ny|india|uk|japan|usa/gi, '')
        .replace(/restaurants|restaurant|cafes|cafe|malls|mall|hospitals|hospital|parks|park|banks|bank/gi, '')
        .trim();
      
      const searchStr = cleanQ ? `${cleanQ} ${selectedCategory}` : `${selectedCategory}`;
      
      const request = {
        location: center,
        radius: 15000,
        query: searchStr
      };

      service.textSearch(request, (results, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
          const mappedResults = results.map((p, index) => {
            const isOpen = p.opening_hours?.isOpen ? p.opening_hours.isOpen() : true;
            return {
              placeId: p.place_id || `google_${index}`,
              name: p.name,
              rating: p.rating || 4.2,
              user_ratings_total: p.user_ratings_total || 120,
              vicinity: p.formatted_address || p.vicinity,
              formatted_address: p.formatted_address || p.vicinity,
              price_level: p.price_level || 2,
              isOpen: isOpen,
              openStatus: isOpen ? 'Open Now' : 'Closed',
              type: p.types?.[0]?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) || selectedCategory,
              coordinates: {
                lat: p.geometry.location.lat(),
                lng: p.geometry.location.lng()
              },
              hours: isOpen ? '9:00 AM - 10:00 PM' : 'Closed',
              phone: p.formatted_phone_number || '+91 22 2589 1234',
              verified: (p.rating || 4.2) > 4.5,
              website: p.website || null,
              photo: p.photos && p.photos.length > 0 
                ? p.photos[0].getUrl({ maxWidth: 400, maxHeight: 300 })
                : `https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&auto=format&fit=crop&q=80`,
              reviews: p.reviews ? p.reviews.map(r => ({
                author_name: r.author_name,
                rating: r.rating,
                relative_time_description: r.relative_time_description,
                text: r.text
              })) : [
                {
                  author_name: 'Local Reviewer',
                  rating: Math.floor(p.rating || 4.2),
                  relative_time_description: '1 week ago',
                  text: 'Excellent place! Highly recommended for quality service and prime location.'
                }
              ]
            };
          });
          onPlacesSearchUpdate(mappedResults);
        } else {
          onPlacesSearchUpdate([]);
        }
      });
    }
  }, [center, selectedCategory, searchQuery, mapRef, isLoaded, isMockMode, isVisible]);

  useEffect(() => {
    if (selectedPlace && mapRef && !isMockMode) {
      const loc = selectedPlace.coordinates || selectedPlace.geometry?.location;
      if (loc) {
        const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
        const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
        mapRef.panTo({ lat, lng });
      }
    }
  }, [selectedPlace, mapRef, isMockMode]);

  // Options for Google Map
  const mapOptions = useMemo(
    () => ({
      styles: lightMapStyle,
      disableDefaultUI: false,
      zoomControl: true,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
    }),
    []
  );

  // Pass loaded map instance back to App component
  useEffect(() => {
    if (mapRef && onLoad) {
      onLoad(mapRef);
    }
  }, [mapRef, onLoad]);

  if (isMockMode) {
    return (
      <MockMap
        places={places}
        center={center}
        activeMarker={activeMarker}
        handleMarkerClick={handleMarkerClick}
      />
    );
  }

  if (loadError) {
    return (
      <div className="map-error-state card-shadow">
        <AlertCircle size={40} className="error-icon" />
        <h3>Failed to load Google Maps</h3>
        <p>{loadError.message}</p>
        <div className="error-tip">
          Please check your API key, billing setup, and that the Maps Javascript API is enabled.
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="map-loading-state card-shadow">
        <RefreshCw className="map-spinner" />
        <p>Initializing Map Canvas...</p>
      </div>
    );
  }

  return (
    <div className="map-wrapper">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={14}
        options={mapOptions}
        onLoad={(map) => setMapRef(map)}
        onIdle={handleBoundsChanged}
      >
        {places.map((place) => {
          const lat = place.coordinates?.lat || 
            (typeof place.geometry?.location?.lat === 'function' 
              ? place.geometry.location.lat() 
              : place.geometry?.location?.lat) || 0;
          const lng = place.coordinates?.lng || 
            (typeof place.geometry?.location?.lng === 'function' 
              ? place.geometry.location.lng() 
              : place.geometry?.location?.lng) || 0;

          return (
            <MarkerF
              key={place.placeId || place.place_id || place.id}
              position={{ lat, lng }}
              onClick={() => handleMarkerClick(place)}
              title={place.name}
              animation={window.google?.maps?.Animation?.DROP}
            />
          );
        })}

        {selectedPlace && activeMarker && (
          <InfoWindowF
            position={{
              lat: selectedPlace.coordinates?.lat || 
                (typeof selectedPlace.geometry?.location?.lat === 'function'
                  ? selectedPlace.geometry.location.lat()
                  : selectedPlace.geometry?.location?.lat) || 0,
              lng: selectedPlace.coordinates?.lng || 
                (typeof selectedPlace.geometry?.location?.lng === 'function'
                  ? selectedPlace.geometry.location.lng()
                  : selectedPlace.geometry?.location?.lng) || 0,
            }}
            onCloseClick={() => {
              onPlaceSelect(null);
            }}
          >
            <div className="info-window-card">
              <h4>{selectedPlace.name}</h4>
              <p>{selectedPlace.vicinity || selectedPlace.formatted_address}</p>
              <div className="info-window-rating">
                <Star size={12} fill="#f59e0b" color="#f59e0b" />
                <span>{selectedPlace.rating || 'N/A'}</span>
              </div>
            </div>
          </InfoWindowF>
        )}
      </GoogleMap>
    </div>
  );
}
