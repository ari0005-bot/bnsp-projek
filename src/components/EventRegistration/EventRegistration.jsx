import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './EventRegistration.css';

const EventRegistration = ({ event, onRegistrationComplete }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [registrationData, setRegistrationData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });

  useEffect(() => {
    
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (userData.email) {
      setRegistrationData(prev => ({
        ...prev,
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || ''
      }));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRegistrationData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegister = async () => {
    
    if (!registrationData.name || !registrationData.email || !registrationData.phone) {
      alert('Mohon lengkapi data registrasi Anda!');
      return;
    }

    if (!registrationData.email.includes('@')) {
      alert('Format email tidak valid!');
      return;
    }

    setLoading(true);

    try {
     
      const registration = {
        id: Date.now().toString(),
        eventId: event.id,
        eventTitle: event.title,
        eventDate: event.date,
        eventLocation: event.location,
        eventPrice: event.price,
        registrantName: registrationData.name,
        registrantEmail: registrationData.email,
        registrantPhone: registrationData.phone,
        registrantAddress: registrationData.address,
        notes: registrationData.notes,
        status: 'pending',
        paymentStatus: 'unpaid',
        createdAt: new Date().toISOString()
      };

      
      const existingRegistrations = JSON.parse(localStorage.getItem('eventRegistrations') || '[]');
      existingRegistrations.push(registration);
      localStorage.setItem('eventRegistrations', JSON.stringify(existingRegistrations));

     
      if (event.price > 0) {
        const paymentData = {
          eventId: event.id,
          eventTitle: event.title,
          amount: event.price,
          customerName: registrationData.name,
          customerEmail: registrationData.email,
          customerPhone: registrationData.phone,
          itemName: `Registration - ${event.title}`,
          registrationId: registration.id
        };

      
        navigate('/payment', { state: { paymentData } });
      } else {
        
        registration.status = 'confirmed';
        registration.paymentStatus = 'paid';
        
        const updatedRegistrations = JSON.parse(localStorage.getItem('eventRegistrations') || '[]');
        const regIndex = updatedRegistrations.findIndex(r => r.id === registration.id);
        if (regIndex !== -1) {
          updatedRegistrations[regIndex] = registration;
          localStorage.setItem('eventRegistrations', JSON.stringify(updatedRegistrations));
        }

        alert('Registrasi berhasil! Anda sudah terdaftar untuk event ini.');
        if (onRegistrationComplete) {
          onRegistrationComplete(registration);
        }
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert('Terjadi kesalahan saat registrasi. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="event-registration">
      <div className="registration-header">
        <h3>📝 Form Registrasi Event</h3>
        <div className="event-summary">
          <h4>{event.title}</h4>
          <div className="event-details">
            <p>📅 {new Date(event.date).toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
            <p>📍 {event.location}</p>
            <p className="price-tag">
              💰 {event.price > 0 ? 
                `Rp ${event.price.toLocaleString('id-ID')}` : 
                'GRATIS'
              }
            </p>
          </div>
        </div>
      </div>

      <div className="registration-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Nama Lengkap *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={registrationData.name}
              onChange={handleInputChange}
              placeholder="Masukkan nama lengkap"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={registrationData.email}
              onChange={handleInputChange}
              placeholder="email@example.com"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Nomor Telepon *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={registrationData.phone}
              onChange={handleInputChange}
              placeholder="08123456789"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="address">Alamat (Opsional)</label>
            <textarea
              id="address"
              name="address"
              value={registrationData.address}
              onChange={handleInputChange}
              placeholder="Masukkan alamat lengkap"
              rows={2}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="notes">Catatan Tambahan (Opsional)</label>
            <textarea
              id="notes"
              name="notes"
              value={registrationData.notes}
              onChange={handleInputChange}
              placeholder="Informasi tambahan yang perlu diketahui panitia"
              rows={2}
            />
          </div>
        </div>

        <div className="payment-notice">
          {event.price > 0 ? (
            <div className="paid-notice">
              <p>⚠️ Event ini berbayar. Anda akan diarahkan ke halaman pembayaran setelah klik "Daftar Sekarang".</p>
              <p className="amount-notice">Total pembayaran: <strong>Rp {event.price.toLocaleString('id-ID')}</strong></p>
            </div>
          ) : (
            <div className="free-notice">
              <p>✅ Event ini gratis! Anda akan langsung terdaftar setelah klik "Daftar Sekarang".</p>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button
            className="btn-register"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? 'Memproses...' : 'Daftar Sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventRegistration;
