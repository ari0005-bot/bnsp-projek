import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEvents } from '../../services/api';
import EventCard from '../../components/EventCard/EventCard';
import './Events.css';

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    category: '',
    priceRange: '',
    search: ''
  });
  const [viewMode, setViewMode] = useState('grid'); 

  useEffect(() => {
    fetchEvents();
    
    
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('event');
    const registerId = urlParams.get('register');
    
    if (eventId) {
     
      setTimeout(() => {
        const element = document.getElementById(`event-${eventId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          element.classList.add('highlighted');
        }
      }, 500);
    }
    
    if (registerId) {
      
      setTimeout(() => {
        const event = events.find(e => e.id === registerId);
        if (event) {
         
          const element = document.getElementById(`event-${registerId}`);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          
            const registerBtn = element.querySelector('.btn-register');
            if (registerBtn) {
              registerBtn.click();
            }
          }
        }
      }, 1000);
    }
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      
     
      let apiEvents = [];
      try {
        const { data } = await getEvents();
        apiEvents = data;
      } catch (error) {
        console.warn('API Error, using localStorage only:', error);
      }
      
      const localEvents = JSON.parse(localStorage.getItem('events') || '[]');
      const allEvents = [...apiEvents, ...localEvents];
      
     
      const uniqueEvents = allEvents.filter((event, index, self) => 
        index === self.findIndex(e => e.id === event.id)
      );
      
      setEvents(uniqueEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilter(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const getFilteredEvents = () => {
    return events.filter(event => {
      
      if (filter.category && event.category !== filter.category) {
        return false;
      }
      
    
      if (filter.priceRange) {
        switch (filter.priceRange) {
          case 'free':
            if (event.price !== 0) return false;
            break;
          case 'low':
            if (event.price === 0 || event.price > 500000) return false;
            break;
          case 'medium':
            if (event.price < 500000 || event.price > 1500000) return false;
            break;
          case 'high':
            if (event.price <= 1500000) return false;
            break;
        }
      }
      
    
      if (filter.search) {
        const searchTerm = filter.search.toLowerCase();
        const searchableText = `${event.title} ${event.description} ${event.location} ${event.category}`.toLowerCase();
        if (!searchableText.includes(searchTerm)) {
          return false;
        }
      }
      
      return true;
    });
  };

  const getCategories = () => {
    const categories = [...new Set(events.map(event => event.category))];
    return categories.sort();
  };

  const filteredEvents = getFilteredEvents();
  const categories = getCategories();

  if (loading) {
    return (
      <div className="events-container">
        <div className="events-loading">
          <div className="spinner"></div>
          <p>Memuat data event...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="events-container">
      <div className="events-header">
        <h1>🎯 Event ActivistHub</h1>
        <p>Temukan dan daftar event yang sesuai dengan minat Anda</p>
      </div>

      <div className="events-filters">
        <div className="filter-section">
          <div className="filter-group">
            <label htmlFor="search">Cari Event</label>
            <input
              id="search"
              type="text"
              placeholder="Cari berdasarkan nama, lokasi, atau kategori..."
              value={filter.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <label htmlFor="category">Kategori</label>
            <select
              id="category"
              value={filter.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
              className="filter-select"
            >
              <option value="">Semua Kategori</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="priceRange">Rentang Harga</label>
            <select
              id="priceRange"
              value={filter.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
              className="filter-select"
            >
              <option value="">Semua Harga</option>
              <option value="free">Gratis</option>
              <option value="low">Rp 1 - 500K</option>
              <option value="medium">Rp 500K - 1.5M</option>
              <option value="high">Di atas Rp 1.5M</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Tampilan</label>
            <div className="view-toggle">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
              >
                ⊞
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="List View"
              >
                ☰
              </button>
            </div>
          </div>
        </div>

        <div className="filter-summary">
          <span>{filteredEvents.length} event ditemukan</span>
          {Object.values(filter).some(v => v !== '') && (
            <button
              className="clear-filters"
              onClick={() => setFilter({ category: '', priceRange: '', search: '' })}
            >
              Hapus Filter
            </button>
          )}
        </div>

        <div className={`events-content ${viewMode}`}>
          {filteredEvents.length > 0 ? (
            filteredEvents.map(event => (
              <div key={event.id} id={`event-${event.id}`}>
                <EventCard
                  event={event}
                  showRegistration={true}
                  compact={viewMode === 'list'}
                />
              </div>
            ))
          ) : (
            <div className="no-events">
              <div className="no-events-icon">🔍</div>
              <h3>Tidak Ada Event Ditemukan</h3>
              <p>
                {Object.values(filter).some(v => v !== '') 
                  ? 'Coba ubah filter atau kata kunci pencarian Anda.'
                  : 'Belum ada event yang tersedia saat ini.'
                }
              </p>
              {Object.values(filter).some(v => v !== '') && (
                <button
                  className="btn-reset"
                  onClick={() => setFilter({ category: '', priceRange: '', search: '' })}
                >
                  Reset Filter
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;
