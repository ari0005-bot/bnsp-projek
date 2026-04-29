import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserTransactions } from '../../services/paymentService';
import './PaymentHistory.css';

const PaymentHistory = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (!userData.email) {
      navigate('/login');
      return;
    }

    fetchTransactions(userData.email);
  }, [navigate]);

  const fetchTransactions = (userEmail) => {
    try {
      const userTransactions = getUserTransactions(userEmail);
      setTransactions(userTransactions || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTransactions = transactions.filter(transaction => {
    if (filter === 'all') return true;
    return transaction.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return '#28a745';
      case 'pending': return '#ffc107';
      case 'failed': return '#dc3545';
      case 'refunded': return '#6c757d';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'success': return 'Berhasil';
      case 'pending': return 'Menunggu';
      case 'failed': return 'Gagal';
      case 'refunded': return 'Dikembalikan';
      default: return 'Unknown';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="payment-history-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Memuat riwayat pembayaran...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-history-container">
      <div className="payment-history-card">
        <div className="payment-history-header">
          <h2>Riwayat Pembayaran</h2>
          <p>Lihat semua transaksi pembayaran Anda</p>
        </div>

        <div className="filter-section">
          <label>Filter Status:</label>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Semua</option>
            <option value="success">Berhasil</option>
            <option value="pending">Menunggu</option>
            <option value="failed">Gagal</option>
            <option value="refunded">Dikembalikan</option>
          </select>
        </div>

        <div className="transactions-list">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <div key={transaction.orderId} className="transaction-item">
                <div className="transaction-header">
                  <div className="transaction-info">
                    <h4>{transaction.itemName}</h4>
                    <p className="order-id">Order ID: {transaction.orderId}</p>
                  </div>
                  <div className="transaction-status">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(transaction.status) }}
                    >
                      {getStatusText(transaction.status)}
                    </span>
                  </div>
                </div>

                <div className="transaction-details">
                  <div className="detail-row">
                    <label>Jumlah:</label>
                    <span className="amount">{formatCurrency(transaction.amount)}</span>
                  </div>
                  <div className="detail-row">
                    <label>Tanggal:</label>
                    <span>{formatDate(transaction.createdAt)}</span>
                  </div>
                  {transaction.paidAt && (
                    <div className="detail-row">
                      <label>Dibayar:</label>
                      <span>{formatDate(transaction.paidAt)}</span>
                    </div>
                  )}
                  {transaction.refundReason && (
                    <div className="detail-row">
                      <label>Alasan Refund:</label>
                      <span>{transaction.refundReason}</span>
                    </div>
                  )}
                </div>

                <div className="transaction-actions">
                  {transaction.status === 'pending' && (
                    <button className="btn-complete">
                      Lanjutkan Pembayaran
                    </button>
                  )}
                  {transaction.status === 'success' && (
                    <button className="btn-receipt">
                      Lihat Bukti
                    </button>
                  )}
                  <button className="btn-details">
                    Detail
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-transactions">
              <div className="no-transactions-icon">📄</div>
              <h3>Belum Ada Transaksi</h3>
              <p>Anda belum memiliki riwayat pembayaran.</p>
              <button 
                className="btn-explore"
                onClick={() => navigate('/dashboard')}
              >
                Jelajahi Event
              </button>
            </div>
          )}
        </div>

        <div className="payment-summary">
          <h3>Ringkasan Pembayaran</h3>
          <div className="summary-grid">
            <div className="summary-item">
              <label>Total Transaksi:</label>
              <span>{transactions.length}</span>
            </div>
            <div className="summary-item">
              <label>Berhasil:</label>
              <span style={{ color: '#28a745' }}>
                {transactions.filter(t => t.status === 'success').length}
              </span>
            </div>
            <div className="summary-item">
              <label>Menunggu:</label>
              <span style={{ color: '#ffc107' }}>
                {transactions.filter(t => t.status === 'pending').length}
              </span>
            </div>
            <div className="summary-item">
              <label>Gagal:</label>
              <span style={{ color: '#dc3545' }}>
                {transactions.filter(t => t.status === 'failed').length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;
