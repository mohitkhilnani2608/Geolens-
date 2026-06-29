import { useState } from 'react';
import { 
  Compass, 
  Search, 
  Coffee, 
  Utensils, 
  Hotel, 
  Fuel, 
  Activity, 
  Building2, 
  Building, 
  GraduationCap, 
  Trees 
} from 'lucide-react';
import './Navbar.css';

const categories = [
  { id: 'restaurant', name: 'Restaurants', icon: Utensils, color: '#ef4444' },
  { id: 'hospital', name: 'Hospitals', icon: Activity, color: '#06b6d4' },
  { id: 'shopping_mall', name: 'Malls', icon: Building2, color: '#a855f7' },
  { id: 'lodging', name: 'Hotels', icon: Hotel, color: '#3b82f6' },
  { id: 'school', name: 'Schools', icon: GraduationCap, color: '#f59e0b' },
  { id: 'bank', name: 'Banks', icon: Building, color: '#0ea5e9' },
  { id: 'cafe', name: 'Cafes', icon: Coffee, color: '#ea580c' },
  { id: 'park', name: 'Parks', icon: Trees, color: '#10b981' },
  { id: 'gas_station', name: 'Petrol Pumps', icon: Fuel, color: '#64748b' },
];

export default function Navbar({ onSearch, onCategorySelect, activeCategory, cityName, onHomeClick }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-brand" onClick={onHomeClick} style={{ cursor: 'pointer' }}>
        <div className="brand-logo-container">
          <Compass className="brand-logo" />
          <span className="brand-logo-pulse"></span>
        </div>
        <span className="brand-title">awara</span>
      </div>

      <form className="navbar-search" onSubmit={handleSubmit}>
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder={`Search another city... (Current: ${cityName || 'Thane'})`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="btn btn-primary search-btn">
            Search
          </button>
        </div>
      </form>

      <div className="navbar-categories">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              className={`category-chip ${isActive ? 'active' : ''}`}
              onClick={() => onCategorySelect(cat.id)}
              style={{ 
                '--cat-color': cat.color,
                '--cat-bg': cat.color + '12', /* ~7% opacity for soft bg */
              }}
            >
              <Icon size={14} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
