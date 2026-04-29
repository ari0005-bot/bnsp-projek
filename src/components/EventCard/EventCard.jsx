import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventRegistration from '../EventRegistration/EventRegistration';
import './EventCard.css';

const EventCard = ({ event, showRegistration = false, compact = false }) => {
  const navigate = useNavigate();
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  
  React.useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (userData.email) {
      const registrations = JSON.parse(localStorage.getItem('eventRegistrations') || '[]');
      const userRegistration = registrations.find(reg => 
        reg.eventId === event.id && reg.registrantEmail === userData.email
      );
      setIsRegistered(!!userRegistration);
    }
  }, [event.id]);

  const handleRegisterClick = () => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (!userData.email) {
      
      navigate('/login', { state: { returnUrl: `/events/${event.id}` } });
      return;
    }
    
    if (isRegistered) {
      alert('Anda sudah terdaftar untuk event ini!');
      return;
    }

    setShowRegistrationForm(true);
  };

  const handleRegistrationComplete = (registration) => {
    setIsRegistered(true);
    setShowRegistrationForm(false);
    
    if (event.price === 0) {
     
      alert('Registrasi berhasil! Anda sudah terdaftar untuk event ini.');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatPrice = (price) => {
    if (price === 0) return 'GRATIS';
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR'
    }).format(price);
  };

  if (showRegistrationForm) {
    return (
      <div className="event-registration-wrapper">
        <div className="registration-back-button">
          <button onClick={() => setShowRegistrationForm(false)}>
            ← Kembali ke Detail Event
          </button>
        </div>
        <EventRegistration 
          event={event} 
          onRegistrationComplete={handleRegistrationComplete}
        />
      </div>
    );
  }

  return (
    <div className={`event-card ${compact ? 'compact' : ''}`}>
      <div className="event-image">
        <img src={event.image} alt={event.title} />
        <div className="event-category">{event.category}</div>
        {event.price === 0 && (
          <div className="free-badge">GRATIS</div>
        )}
      </div>
      
      <div className="event-content">
        <h3 className="event-title">{event.title}</h3>
        
        <div className="event-details">
          <div className="event-detail-item">
            <span className="icon">📅</span>
            <span>{formatDate(event.date)}</span>
          </div>
          
          <div className="event-detail-item">
            <span className="icon">📍</span>
            <span>{event.location}</span>
          </div>
          
          <div className="event-detail-item price">
            <span className="icon">💰</span>
            <span className={`price-value ${event.price === 0 ? 'free' : 'paid'}`}>
              {formatPrice(event.price)}
            </span>
          </div>
        </div>
        
        <div className="event-description">
          <p>{event.description}</p>
        </div>
        
        <div className="event-actions">
          {isRegistered ? (
            <div className="registered-status">
              <span className="status-icon">✅</span>
              <span>Sudah Terdaftar</span>
            </div>
          ) : (
            <button 
              className={`btn-register ${event.price === 0 ? 'free' : 'paid'}`}
              onClick={handleRegisterClick}
            >
              {event.price === 0 ? 'Daftar Gratis' : 'Daftar & Bayar'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
