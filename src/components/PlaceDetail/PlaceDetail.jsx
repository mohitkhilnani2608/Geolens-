import { useState } from 'react';
import { Star, Phone, Globe, MapPin, Clock, ArrowLeft, Heart, MessageSquare, Compass, Share2, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import './PlaceDetail.css';
import fallbackImage from '../../assets/restaurant-fallback.png';

export default function PlaceDetail({ place, onBack, apiKey }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!place) return null;

  const getLat = () => {
    const loc = place.geometry?.location;
    if (!loc) return 0;
    return typeof loc.lat === 'function' ? loc.lat() : loc.lat || 0;
  };

  const getLng = () => {
    const loc = place.geometry?.location;
    if (!loc) return 0;
    return typeof loc.lng === 'function' ? loc.lng() : loc.lng || 0;
  };

  const checkIsOpen = () => {
    if (place.opening_hours) {
      if (typeof place.opening_hours.isOpen === 'function') {
        return place.opening_hours.isOpen();
      }
      if (typeof place.opening_hours.isOpen === 'boolean') {
        return place.opening_hours.isOpen;
      }
    }
    return place.isOpen;
  };

  // Format rating stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating || 0);
    const hasHalfStar = (rating || 0) % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="half-star-container" style={{ display: 'inline-flex', position: 'relative' }}>
            <Star size={15} color="#cbd5e1" />
            <div className="half-star-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '50%', overflow: 'hidden' }}>
              <Star size={15} fill="#f59e0b" color="#f59e0b" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} size={15} color="#cbd5e1" />);
      }
    }
    return stars;
  };

  // Get Photo URL or fallback
  const getPhotoUrl = () => {
    if (place.photoUrl) return place.photoUrl;
    if (place.photos && place.photos.length > 0) {
      if (typeof place.photos[0].getUrl === 'function') {
        return place.photos[0].getUrl({ maxWidth: 400, maxHeight: 300 });
      }
      if (place.photos[0].photo_reference && apiKey) {
        return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${place.photos[0].photo_reference}&key=${apiKey}`;
      }
    }
    return fallbackImage;
  };

  const getPriceLabel = (level) => {
    return '₹'.repeat(level || 2);
  };

  // Share functionality
  const handleShare = () => {
    const shareText = `Explore "${place.name}" on awara!\n📍 Address: ${place.formatted_address || place.vicinity}\n📞 Phone: ${place.formatted_phone_number || 'N/A'}\n🌐 Web: ${place.website || 'N/A'}`;
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 26, stiffness: 190 }}
      className="place-detail-panel glass-panel"
    >
      {/* Floating Header */}
      <div className="place-detail-header">
        <button onClick={onBack} className="btn-back btn-secondary">
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <div className="header-right-buttons">
          <button 
            onClick={() => setIsFavorite(!isFavorite)} 
            className={`btn-favorite btn-secondary ${isFavorite ? 'favorite-active' : ''}`}
          >
            <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} color={isFavorite ? '#ef4444' : 'currentColor'} />
          </button>
        </div>
      </div>

      {/* Main image banner */}
      <div className="place-detail-image-container">
        <img 
          src={getPhotoUrl()} 
          alt={place.name} 
          className="place-detail-image" 
          onError={(e) => { e.target.src = fallbackImage; }}
        />
        <div className="place-detail-image-gradient"></div>
        <div className="place-detail-basic-info">
          <span className="place-category">
            {place.types?.[0]?.replace('_', ' ') || 'Point of Interest'}
          </span>
          <h2 className="place-title-large">{place.name}</h2>
          
          <div className="place-rating-row">
            <span className="rating-value">{place.rating || 'N/A'}</span>
            <div className="rating-stars">{renderStars(place.rating)}</div>
            <span className="rating-count">({place.user_ratings_total || 0} reviews)</span>
          </div>
        </div>
      </div>

      {/* Place details content */}
      <div className="place-detail-content">
        {/* Quick Action Buttons */}
        <div className="place-quick-actions">
          {place.formatted_phone_number && (
            <a href={`tel:${place.formatted_phone_number}`} className="action-btn card-shadow">
              <Phone size={18} />
              <span>Call</span>
            </a>
          )}
          {place.website && (
            <a href={place.website} target="_blank" rel="noopener noreferrer" className="action-btn card-shadow">
              <Globe size={18} />
              <span>Website</span>
            </a>
          )}
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${getLat()},${getLng()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="action-btn active card-shadow"
          >
            <Compass size={18} />
            <span>Directions</span>
          </a>

          <button onClick={handleShare} className="action-btn card-shadow btn-share-layout">
            {copied ? <Check size={18} className="success-icon-copy" /> : <Share2 size={18} />}
            <span>{copied ? 'Copied!' : 'Share'}</span>
          </button>
        </div>

        {/* Detailed Info Section */}
        <div className="info-section glass-panel">
          <div className="info-item">
            <MapPin className="info-icon text-primary" size={18} />
            <p className="info-text">{place.formatted_address || place.vicinity}</p>
          </div>

          <div className="info-item">
            <Clock className="info-icon text-primary" size={18} />
            <div className="info-text-group">
              <span className={`status-badge-dot ${checkIsOpen() ? 'open' : 'closed'}`}>
                {checkIsOpen() ? 'Open Now' : 'Closed'}
              </span>
              {place.opening_hours?.weekday_text && (
                <div className="weekday-text-list">
                  {place.opening_hours.weekday_text.map((day, idx) => (
                    <div key={idx} className="weekday-row">{day}</div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {place.price_level !== undefined && (
            <div className="info-item">
              <span className="info-price-icon text-primary">{getPriceLabel(place.price_level)}</span>
              <p className="info-text">Cost: {getPriceLabel(place.price_level)} (Moderate)</p>
            </div>
          )}
        </div>

        {/* Reviews Section */}
        <div className="reviews-section">
          <div className="section-title-row">
            <MessageSquare size={16} className="title-icon" />
            <h3>Customer Reviews</h3>
          </div>

          {place.reviews && place.reviews.length > 0 ? (
            <div className="reviews-list">
              {place.reviews.map((review, idx) => (
                <div key={idx} className="review-card card-shadow">
                  <div className="review-header">
                    <img
                      src={review.profile_photo_url || `https://api.dicebear.com/7.x/initials/svg?seed=${review.author_name}`}
                      alt={review.author_name}
                      className="reviewer-avatar"
                    />
                    <div className="reviewer-info">
                      <span className="reviewer-name">{review.author_name}</span>
                      <div className="reviewer-rating">
                        <div style={{ display: 'flex' }}>{renderStars(review.rating)}</div>
                        <span className="review-time">{review.relative_time_description}</span>
                      </div>
                    </div>
                  </div>
                  <p className="review-text">"{review.text}"</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-reviews">No reviews available for this place yet.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
