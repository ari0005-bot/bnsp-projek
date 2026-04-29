import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEvents, getUsers } from '../../services/api';
import { getUserTransactions } from '../../services/paymentService';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import './Reports.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
);

const Reports = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  
  
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportType, setReportType] = useState('events');
  const [chartType, setChartType] = useState('bar');

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (!userData.email) {
      navigate('/login');
      return;
    }

    fetchData();
    
    
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - (30 * 24 * 60 * 60 * 1000));
    setEndDate(today.toISOString().split('T')[0]);
    setStartDate(thirtyDaysAgo.toISOString().split('T')[0]);
  }, [navigate]);

  const fetchData = async () => {
    try {
      
      let apiEvents = [];
      try {
        const { data } = await getEvents();
        apiEvents = data;
      } catch (error) {
        console.warn('API Error, using localStorage only:', error);
      }
      const localEvents = JSON.parse(localStorage.getItem('events') || '[]');
      const allEvents = [...apiEvents, ...localEvents];
      setEvents(allEvents);

      
      const localUsers = JSON.parse(localStorage.getItem('users') || '[]');
      setUsers(localUsers);

      
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      if (userData.email) {
        const userTransactions = getUserTransactions(userData.email);
        setTransactions(userTransactions || []);
      }

      
      const registeredEvents = JSON.parse(localStorage.getItem('registeredEvents') || '[]');
      setRegisteredEvents(registeredEvents);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const [registeredEvents, setRegisteredEvents] = useState([]);

 
  const getFilteredData = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999); 

    switch (reportType) {
      case 'events':
        return events.filter(event => {
          const eventDate = new Date(event.createdAt || event.date);
          return eventDate >= start && eventDate <= end;
        });

      case 'users':
        return users.filter(user => {
          const userDate = new Date(user.createdAt);
          return userDate >= start && userDate <= end;
        });

      case 'transactions':
        return transactions.filter(transaction => {
          const transactionDate = new Date(transaction.createdAt);
          return transactionDate >= start && transactionDate <= end;
        });

      case 'registrations':
        return registeredEvents.filter(reg => {
          const regDate = new Date(reg.createdAt);
          return regDate >= start && regDate <= end;
        });

      default:
        return [];
    }
  };

  const filteredData = getFilteredData();

  
  const getChartData = () => {
    if (filteredData.length === 0) {
      return {
        labels: ['No Data'],
        datasets: [{
          label: 'No Data Available',
          data: [0],
          backgroundColor: 'rgba(200, 200, 200, 0.8)',
        }],
      };
    }

    switch (reportType) {
      case 'events':
        const categoryStats = filteredData.reduce((acc, event) => {
          acc[event.category] = (acc[event.category] || 0) + 1;
          return acc;
        }, {});
        
        return {
          labels: Object.keys(categoryStats),
          datasets: [{
            label: 'Jumlah Event per Kategori',
            data: Object.values(categoryStats),
            backgroundColor: [
              'rgba(34, 197, 94, 0.8)',
              'rgba(14, 165, 233, 0.8)',
              'rgba(251, 191, 36, 0.8)',
              'rgba(239, 68, 68, 0.8)',
              'rgba(139, 92, 246, 0.8)',
            ],
            borderColor: [
              'rgba(34, 197, 94, 1)',
              'rgba(14, 165, 233, 1)',
              'rgba(251, 191, 36, 1)',
              'rgba(239, 68, 68, 1)',
              'rgba(139, 92, 246, 1)',
            ],
            borderWidth: 2,
          }],
        };

      case 'users':
        const roleStats = filteredData.reduce((acc, user) => {
          acc[user.role] = (acc[user.role] || 0) + 1;
          return acc;
        }, {});
        
        return {
          labels: Object.keys(roleStats),
          datasets: [{
            label: 'Jumlah User per Role',
            data: Object.values(roleStats),
            backgroundColor: [
              'rgba(239, 68, 68, 0.8)',
              'rgba(14, 165, 233, 0.8)',
              'rgba(34, 197, 94, 0.8)',
            ],
            borderColor: [
              'rgba(239, 68, 68, 1)',
              'rgba(14, 165, 233, 1)',
              'rgba(34, 197, 94, 1)',
            ],
            borderWidth: 2,
          }],
        };

      case 'transactions':
        const statusStats = filteredData.reduce((acc, transaction) => {
          acc[transaction.status] = (acc[transaction.status] || 0) + 1;
          return acc;
        }, {});
        
        return {
          labels: Object.keys(statusStats),
          datasets: [{
            label: 'Status Transaksi',
            data: Object.values(statusStats),
            backgroundColor: [
              'rgba(34, 197, 94, 0.8)',
              'rgba(251, 191, 36, 0.8)',
              'rgba(239, 68, 68, 0.8)',
              'rgba(108, 117, 125, 0.8)',
            ],
            borderColor: [
              'rgba(34, 197, 94, 1)',
              'rgba(251, 191, 36, 1)',
              'rgba(239, 68, 68, 1)',
              'rgba(108, 117, 125, 1)',
            ],
            borderWidth: 2,
          }],
        };

      case 'registrations':
        const registrationStats = filteredData.reduce((acc, reg) => {
          acc[reg.status] = (acc[reg.status] || 0) + 1;
          return acc;
        }, {});
        
        return {
          labels: Object.keys(registrationStats),
          datasets: [{
            label: 'Status Pendaftaran',
            data: Object.values(registrationStats),
            backgroundColor: [
              'rgba(34, 197, 94, 0.8)',
              'rgba(251, 191, 36, 0.8)',
              'rgba(239, 68, 68, 0.8)',
            ],
            borderColor: [
              'rgba(34, 197, 94, 1)',
              'rgba(251, 191, 36, 1)',
              'rgba(239, 68, 68, 1)',
            ],
            borderWidth: 2,
          }],
        };

      default:
        return {
          labels: ['No Data'],
          datasets: [{
            label: 'No Data Available',
            data: [0],
            backgroundColor: 'rgba(200, 200, 200, 0.8)',
          }],
        };
    }
  };

  const chartData = getChartData();

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 12,
            weight: 'bold',
          },
          padding: 15,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          size: 12,
        },
      },
    },
    scales: chartType === 'bar' || chartType === 'line' ? {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          font: {
            size: 11,
            weight: '600',
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
            weight: '600',
          },
        },
      },
    } : {},
  };

  const exportToCSV = () => {
    const headers = ['Tanggal', 'Nama', 'Status', 'Detail'];
    const csvContent = [
      headers.join(','),
      ...filteredData.map(item => {
        const date = new Date(item.createdAt || item.date).toLocaleDateString('id-ID');
        const name = item.name || item.title || item.itemName || 'Unknown';
        const status = item.status || item.role || 'N/A';
        const detail = item.email || item.category || item.amount || 'N/A';
        return [date, name, status, detail].join(',');
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-${reportType}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return <Bar data={chartData} options={chartOptions} />;
      case 'pie':
        return <Pie data={chartData} options={{ ...chartOptions, scales: {} }} />;
      case 'line':
        return <Line data={chartData} options={chartOptions} />;
      default:
        return <Bar data={chartData} options={chartOptions} />;
    }
  };

  if (loading) {
    return (
      <div className="reports-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Memuat data laporan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-container">
      <div className="reports-card">
        <div className="reports-header">
          <h2>Laporan & Analytics</h2>
          <p>Analisis data berdasarkan rentang tanggal</p>
        </div>

        <div className="filters-section">
          <div className="filter-row">
            <div className="filter-group">
              <label>Tipe Laporan:</label>
              <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
                <option value="events">Event</option>
                <option value="users">User</option>
                <option value="transactions">Transaksi</option>
                <option value="registrations">Pendaftaran</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Tipe Chart:</label>
              <select value={chartType} onChange={(e) => setChartType(e.target.value)}>
                <option value="bar">Bar Chart</option>
                <option value="pie">Pie Chart</option>
                <option value="line">Line Chart</option>
              </select>
            </div>
          </div>

          <div className="filter-row">
            <div className="filter-group">
              <label>Dari Tanggal:</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                max={endDate}
              />
            </div>

            <div className="filter-group">
              <label>Sampai Tanggal:</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                min={startDate}
              />
            </div>

            <div className="filter-group">
              <label>&nbsp;</label>
              <button className="btn-export" onClick={exportToCSV}>
                Export CSV
              </button>
            </div>
          </div>
        </div>

        <div className="stats-summary">
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>{filteredData.length}</h3>
              <p>Total {reportType}</p>
            </div>
          </div>
          
          {reportType === 'transactions' && (
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <h3>
                  {new Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR',
                  }).format(
                    filteredData
                      .filter(t => t.status === 'success')
                      .reduce((sum, t) => sum + (t.amount || 0), 0)
                  )}
                </h3>
                <p>Total Revenue</p>
              </div>
            </div>
          )}
        </div>

        <div className="chart-section">
          <h3>Visualisasi Data</h3>
          <div className="chart-container">
            {renderChart()}
          </div>
        </div>

        <div className="data-table">
          <h3>Data Tabel</h3>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Nama</th>
                  <th>Status</th>
                  <th>Detail</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.slice(0, 10).map((item, index) => (
                  <tr key={index}>
                    <td>
                      {new Date(item.createdAt || item.date).toLocaleDateString('id-ID')}
                    </td>
                    <td>{item.name || item.title || item.itemName || 'Unknown'}</td>
                    <td>
                      <span className="status-badge">
                        {item.status || item.role || 'N/A'}
                      </span>
                    </td>
                    <td>{item.email || item.category || item.amount || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredData.length > 10 && (
            <div className="table-info">
              <p>Menampilkan 10 dari {filteredData.length} data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
