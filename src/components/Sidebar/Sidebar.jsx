import { useState } from 'react';
import { Star, Filter, MapPin, Award, Globe, Phone, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PlaceDetail from '../PlaceDetail/PlaceDetail';
import './Sidebar.css';
import fallbackImage from '../../assets/restaurant-fallback.png';

// Earth radius in km
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  if (!lat1 || !lon1 || !lat2 || !lon2) return (Math.random() * 2 + 0.5).toFixed(1);
  const R = 6371; 
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return (R * c).toFixed(1);
};

// Framer Motion variants for lists
const listContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  show: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { type: 'spring', stiffness: 120, damping: 14 }
  }
};

// Skeleton shimmer card for high fidelity loaders
const SkeletonCard = () => (
  <div className="place-card skeleton-card" style={{ cursor: 'default', pointerEvents: 'none' }}>
    <div className="place-card-image-box skeleton-loader" style={{ height: '130px', border: 'none' }}></div>
    <div className="place-card-body" style={{ gap: '10px' }}>
      <div className="place-card-main" style={{ gap: '8px' }}>
        <div className="skeleton-loader" style={{ width: '40px', height: '10px', borderRadius: '4px' }}></div>
        <div className="skeleton-loader" style={{ width: '80%', height: '16px', borderRadius: '6px' }}></div>
        <div className="skeleton-loader" style={{ width: '90%', height: '12px', borderRadius: '4px' }}></div>
        <div className="skeleton-loader" style={{ width: '60%', height: '12px', borderRadius: '4px' }}></div>
      </div>
      <div className="place-card-footer" style={{ borderTop: 'none', paddingTop: '4px' }}>
        <div className="skeleton-loader" style={{ width: '45px', height: '12px', borderRadius: '4px' }}></div>
        <div className="skeleton-loader" style={{ width: '70px', height: '14px', borderRadius: '6px' }}></div>
      </div>
    </div>
  </div>
);

export default function Sidebar({
  places,
  selectedPlace,
  onPlaceSelect,
  loading,
  ratingFilter,
  onRatingFilterChange,
  openNowFilter,
  onOpenNowFilterChange,
  hasWebsiteFilter,
  onHasWebsiteFilterChange,
  hasPhoneFilter,
  onHasPhoneFilterChange,
  apiKey,
  center
}) {
  const [showFilters, setShowFilters] = useState(true);

  const getDistanceLabel = (place) => {
    const loc = place.geometry?.location;
    if (!loc) return '1.5 km';
    const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
    const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
    return `${calculateDistance(center.lat, center.lng, lat, lng)} km`;
  };

  const getPlaceImage = (place) => {
    if (place.photoUrl) return place.photoUrl;
    if (place.photos && place.photos.length > 0) {
      if (typeof place.photos[0].getUrl === 'function') {
        return place.photos[0].getUrl({ maxWidth: 200, maxHeight: 150 });
      }
    }
    return fallbackImage;
  };

  return (
    <div className="sidebar-container glass-panel">
      {/* Header and Smart Filters */}
      <div className="sidebar-header">
        <div 
          className="sidebar-title-row" 
          onClick={() => setShowFilters(!showFilters)}
          style={{ cursor: 'pointer', display: 'flex', justifyContent: 'space-between', width: '100%', userSelect: 'none' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} className="text-primary" />
            <h3>Smart Filters</h3>
          </div>
          {showFilters ? <ChevronUp size={16} className="text-secondary" /> : <ChevronDown size={16} className="text-secondary" />}
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="filters-wrapper"
              style={{ overflow: 'hidden' }}
            >
              <div className="filter-controls-row">
                <div className="filter-group">
                  <label htmlFor="rating-select">Min Rating</label>
                  <select
                    id="rating-select"
                    value={ratingFilter}
                    onChange={(e) => onRatingFilterChange(Number(e.target.value))}
                    className="filter-select"
                  >
                    <option value={0}>All Ratings</option>
                    <option value={3.5}>3.5+ Stars</option>
                    <option value={4.0}>4.0+ Stars</option>
                    <option value={4.5}>4.5+ Stars</option>
                  </select>
                </div>

                <motion.button
                  onClick={() => onOpenNowFilterChange(!openNowFilter)}
                  className={`filter-toggle-btn ${openNowFilter ? 'active' : ''}`}
                  whileTap={{ scale: 0.95 }}
                >
                  <Clock size={12} />
                  Open Now
                </motion.button>
              </div>

              <div className="filter-checkbox-row">
                <motion.button
                  onClick={() => onHasWebsiteFilterChange(!hasWebsiteFilter)}
                  className={`filter-checkbox-btn ${hasWebsiteFilter ? 'active' : ''}`}
                  whileTap={{ scale: 0.95 }}
                >
                  <Globe size={12} />
                  Has Website
                </motion.button>

                <motion.button
                  onClick={() => onHasPhoneFilterChange(!hasPhoneFilter)}
                  className={`filter-checkbox-btn ${hasPhoneFilter ? 'active' : ''}`}
                  whileTap={{ scale: 0.95 }}
                >
                  <Phone size={12} />
                  Has Phone
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Places List */}
      <div className="sidebar-content">
        {loading ? (
          <div className="places-list" style={{ gap: '14px' }}>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : places.length === 0 ? (
          <div className="empty-state">
            <MapPin size={40} className="empty-icon" />
            <p>No matching places found.</p>
            <span>Try adjusting your filters or searching a different city!</span>
          </div>
        ) : (
          <motion.div 
            className="places-list"
            variants={listContainerVariants}
            initial="hidden"
            animate="show"
          >
            <div className="list-count-badge">
              Found {places.length} matching locations
            </div>
            
            {places.map((place) => {
              const isSelected = selectedPlace?.place_id === place.place_id;
              const isOpen = place.opening_hours?.isOpen?.() || place.isOpen;

              return (
                <motion.div
                  key={place.place_id || place.id}
                  className={`place-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => onPlaceSelect(place)}
                  variants={itemVariants}
                  whileHover={{ y: -3, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="place-card-image-box">
                    <img 
                      src={getPlaceImage(place)} 
                      alt={place.name} 
                      className="place-card-thumbnail"
                      onError={(e) => { e.target.src = fallbackImage; }}
                    />
                    <span className="place-distance-badge">
                      {getDistanceLabel(place)}
                    </span>
                  </div>

                  <div className="place-card-body">
                    <div className="place-card-main">
                      <span className="place-type-badge">
                        {place.types?.[0]?.replace('_', ' ') || 'Place'}
                      </span>
                      <h4 className="place-name-title">{place.name}</h4>
                      <p className="place-address-row">
                        <MapPin size={12} className="card-icon text-primary" />
                        <span>{place.vicinity || place.formatted_address}</span>
                      </p>
                      
                      {place.formatted_phone_number ? (
                        <p className="place-phone-row">
                          <Phone size={12} className="card-icon text-accent" />
                          <span>{place.formatted_phone_number}</span>
                        </p>
                      ) : (
                        <p className="place-phone-row text-muted" style={{ fontStyle: 'italic', fontSize: '11px' }}>
                          No phone number listed
                        </p>
                      )}
                    </div>

                    <div className="place-card-footer">
                      {place.rating && (
                        <div className="stars-mini">
                          <Star size={12} fill="#f59e0b" color="#f59e0b" />
                          <span className="stars-rating-value">{place.rating.toFixed(1)}</span>
                          <span className="stars-reviews-count">({place.user_ratings_total || 0})</span>
                        </div>
                      )}

                      <div className="badge-row">
                        {place.website ? (
                          <span className="website-available-badge" title="Official website available">
                            <Globe size={11} />
                            <span>Web</span>
                          </span>
                        ) : null}

                        {isOpen !== undefined && (
                          <span className={`status-badge-dot ${isOpen ? 'open' : 'closed'}`}>
                            {isOpen ? 'Open' : 'Closed'}
                          </span>
                        )}

                        {place.rating >= 4.6 && (
                          <span className="premium-badge">
                            <Award size={10} />
                            Top
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Place Detail Sub-panel overlay */}
      <AnimatePresence>
        {selectedPlace && (
          <PlaceDetail
            place={selectedPlace}
            onBack={() => onPlaceSelect(null)}
            apiKey={apiKey}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
