import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { createPaymentTransaction, openPaymentPopup, updatePaymentStatus } from '../../services/paymentService';
import './Payment.css';

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [paymentData, setPaymentData] = useState(null);
  const [currentPayment, setCurrentPayment] = useState(null);
  const [selectedMethod, setSelectedMethod] = useState('credit_card');

  useEffect(() => {
  
    const statePayment = location.state?.paymentData;
    const storedPayment = localStorage.getItem('currentPayment');
    
    if (statePayment) {
      setPaymentData(statePayment);
      localStorage.setItem('currentPayment', JSON.stringify(statePayment));
    } else if (storedPayment) {
      setPaymentData(JSON.parse(storedPayment));
    } else {
     
      navigate('/dashboard');
    }
  }, [location.state, navigate]);

  const handlePayment = async () => {
    if (!paymentData) return;

    setLoading(true);
    
    try {
      
      const transactionResult = await createPaymentTransaction({
        amount: paymentData.amount,
        customerName: paymentData.customerName,
        customerEmail: paymentData.customerEmail,
        customerPhone: paymentData.customerPhone,
        itemName: paymentData.itemName,
        eventId: paymentData.eventId,
      });

      if (transactionResult.success) {
        setCurrentPayment(transactionResult.data);
        
       
        const paymentResult = await openPaymentPopup(transactionResult.data.token);
        
       
        if (paymentResult.status === 'success') {
          updatePaymentStatus(transactionResult.data.order_id, 'success', {
            paidAt: new Date().toISOString(),
          });
          
          
          const eventRegistrations = JSON.parse(localStorage.getItem('eventRegistrations') || '[]');
          const updatedEventRegistrations = eventRegistrations.map(reg => 
            reg.eventId === paymentData.eventId && reg.registrantEmail === paymentData.customerEmail
              ? { ...reg, paymentStatus: 'paid', paymentId: transactionResult.data.order_id, status: 'confirmed' }
              : reg
          );
          localStorage.setItem('eventRegistrations', JSON.stringify(updatedEventRegistrations));
          
         
          const registrations = JSON.parse(localStorage.getItem('registeredEvents') || '[]');
          const updatedRegistrations = registrations.map(reg => 
            reg.eventId === paymentData.eventId 
              ? { ...reg, paymentStatus: 'paid', paymentId: transactionResult.data.order_id }
              : reg
          );
          localStorage.setItem('registeredEvents', JSON.stringify(updatedRegistrations));
          
          alert('Pembayaran berhasil! Anda sekarang terdaftar di event.');
          navigate('/dashboard');
        } else {
          updatePaymentStatus(transactionResult.data.order_id, 'failed');
          alert('Pembayaran gagal. Silakan coba lagi.');
        }
      } else {
        alert(transactionResult.message || 'Gagal memproses pembayaran');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Terjadi kesalahan saat memproses pembayaran');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount);
  };

  if (!paymentData) {
    return (
      <div className="payment-container">
        <div className="payment-loading">
          <div className="spinner"></div>
          <p>Memuat data pembayaran...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-card">
        <div className="payment-header">
          <h2>Pembayaran Event</h2>
          <p>Lengkapi pembayaran untuk mengkonfirmasi pendaftaran Anda</p>
        </div>

        <div className="payment-details">
          <div className="payment-item">
            <label>Event:</label>
            <span>{paymentData.itemName}</span>
          </div>
          
          <div className="payment-item">
            <label>Nama:</label>
            <span>{paymentData.customerName}</span>
          </div>
          
          <div className="payment-item">
            <label>Email:</label>
            <span>{paymentData.customerEmail}</span>
          </div>
          
          <div className="payment-item">
            <label>Telepon:</label>
            <span>{paymentData.customerPhone}</span>
          </div>
          
          <div className="payment-amount">
            <label>Total Pembayaran:</label>
            <span className="amount">{formatCurrency(paymentData.amount)}</span>
          </div>
        </div>

        <div className="payment-methods">
          <h3>Metode Pembayaran</h3>
          <div className="payment-methods-grid">
            <div className="payment-method">
              <div className="method-icon">💳</div>
              <span>Kartu Kredit/Debit</span>
            </div>
            <div className="payment-method">
              <div className="method-icon">📱</div>
              <span>E-Wallet (GoPay, OVO, Dana)</span>
            </div>
            <div className="payment-method">
              <div className="method-icon">🏦</div>
              <span>Virtual Account</span>
            </div>
            <div className="payment-method">
              <div className="method-icon">🏪</div>
              <span>Gerai Retail (Indomaret, Alfamart)</span>
            </div>
          </div>
        </div>

        <div className="payment-actions">
          <button 
            className="btn-cancel" 
            onClick={() => navigate('/dashboard')}
            disabled={loading}
          >
            Batal
          </button>
          <button 
            className="btn-pay" 
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? 'Memproses...' : `Bayar ${formatCurrency(paymentData.amount)}`}
          </button>
        </div>

        <div className="payment-info">
          <h4>Informasi Pembayaran</h4>
          <ul>
            <li>Pembayaran aman menggunakan Midtrans</li>
            <li>Berlaku selama 30 menit setelah klik "Bayar"</li>
            <li>Dukungan berbagai metode pembayaran</li>
            <li>Konfirmasi instan untuk e-wallet dan virtual account</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Payment;
