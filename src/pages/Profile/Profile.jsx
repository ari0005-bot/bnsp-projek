import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaEdit, FaSave, FaTimes, FaCamera, FaLock, FaBell, FaCreditCard, FaHistory, FaAward, FaChartLine, FaGraduationCap, FaCertificate, FaBook } from 'react-icons/fa';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('personal');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    province: '',
    city: '',
    bio: '',
    skills: [],
    interests: []
  });
    const [profileImage, setProfileImage] = useState(null);
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    events: true,
    payments: true
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (userData.email) {
      setUser(userData);
      setFormData({
        name: userData.name || '',
        email: userData.email || '',
        phone: userData.phone || '',
        province: userData.province || '',
        city: userData.city || '',
        bio: userData.bio || '',
        skills: userData.skills || [],
        interests: userData.interests || []
      });
      
      // Load notifications preferences
      const savedNotifications = JSON.parse(localStorage.getItem('notifications') || '{}');
      setNotifications({
        email: savedNotifications.email !== undefined ? savedNotifications.email : true,
        push: savedNotifications.push !== undefined ? savedNotifications.push : false,
        events: savedNotifications.events !== undefined ? savedNotifications.events : true,
        payments: savedNotifications.payments !== undefined ? savedNotifications.payments : true
      });
    }
    setLoading(false);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    const updatedUser = {
      ...user,
      ...formData,
      profileImage: profileImage || user.profileImage
    };
    
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    setIsEditing(false);
    
    // Update user in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(u => 
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    alert('Profil berhasil diperbarui!');
  };

  const handleNotificationChange = (key, value) => {
    const updatedNotifications = {
      ...notifications,
      [key]: value
    };
    setNotifications(updatedNotifications);
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
  };

  const handlePasswordChange = () => {
    // Navigate to password change page or show modal
    alert('Fitur ubah password akan segera hadir!');
  };

  const getStats = () => {
    // Mock data untuk statistik pendidikan
    const enrolledCourses = JSON.parse(localStorage.getItem(`enrolledCourses_${user?.email}`) || '[]');
    const completedCourses = enrolledCourses.filter(course => course.status === 'completed');
    const certificates = completedCourses.filter(course => course.certificate);
    
    return {
      totalCourses: enrolledCourses.length,
      completedCourses: completedCourses.length,
      certificatesEarned: certificates.length,
      joinedDate: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('id-ID') : 'N/A'
    };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Memuat profil...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-container">
        <div className="not-logged-in">
          <h2>Anda belum login</h2>
          <p>Silakan login untuk melihat profil Anda</p>
          <button 
            className="btn-primary"
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>Profil Saya</h2>
        <div className="header-actions">
          <button 
            className={`btn ${isEditing ? 'btn-secondary' : 'btn-primary'}`}
            onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
          >
            {isEditing ? <FaSave /> : <FaEdit />}
            {isEditing ? 'Simpan' : 'Edit Profil'}
          </button>
          {isEditing && (
            <button 
              className="btn btn-secondary"
              onClick={() => setIsEditing(false)}
            >
              <FaTimes />
              Batal
            </button>
          )}
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-sidebar">
          <div className="profile-card">
            <div className="profile-avatar">
              {profileImage || user.profileImage ? (
                <img 
                  src={profileImage || user.profileImage} 
                  alt="Profile" 
                  className="avatar-image"
                />
              ) : (
                <div className="avatar-placeholder">
                  <FaUser />
                </div>
              )}
              {isEditing && (
                <label className="camera-overlay">
                  <FaCamera />
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
              )}
            </div>
            <div className="profile-info">
              <h3>{user.name}</h3>
              <p className="user-role">{user.role === 'volunteer' ? 'Siswa' : user.role === 'organizer' ? 'Pengajar' : 'Admin'}</p>
              <p className="member-since">Bergabung sejak {stats.joinedDate}</p>
            </div>
          </div>

          <div className="stats-card">
            <h3>Statistik Pendidikan</h3>
            <div className="stat-item">
              <FaBook className="stat-icon" />
              <div>
                <div className="stat-number">{stats.totalCourses}</div>
                <div className="stat-label">Kursus Diikuti</div>
              </div>
            </div>
            <div className="stat-item">
              <FaGraduationCap className="stat-icon" />
              <div>
                <div className="stat-number">{stats.completedCourses}</div>
                <div className="stat-label">Kursus Selesai</div>
              </div>
            </div>
            <div className="stat-item">
              <FaCertificate className="stat-icon" />
              <div>
                <div className="stat-number">{stats.certificatesEarned}</div>
                <div className="stat-label">Sertifikat Didapat</div>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-tabs">
            <button 
              className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              <FaUser /> Informasi Pribadi
            </button>
            <button 
              className={`tab-btn ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <FaBell /> Notifikasi
            </button>
            <button 
              className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <FaLock /> Keamanan
            </button>
            <button 
              className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
              onClick={() => setActiveTab('activity')}
            >
              <FaHistory /> Aktivitas
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'personal' && (
              <div className="personal-info">
                <div className="info-section">
                  <h4>Informasi Dasar</h4>
                  <div className="form-grid">
                    <div className="form-group">
                      <label>Nama Lengkap</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={isEditing ? 'editable' : 'readonly'}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={isEditing ? 'editable' : 'readonly'}
                      />
                    </div>
                    <div className="form-group">
                      <label>No. Telepon</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={isEditing ? 'editable' : 'readonly'}
                      />
                    </div>
                    <div className="form-group">
                      <label>Provinsi</label>
                      <input
                        type="text"
                        name="province"
                        value={formData.province}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={isEditing ? 'editable' : 'readonly'}
                      />
                    </div>
                    <div className="form-group">
                      <label>Kota/Kabupaten</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        className={isEditing ? 'editable' : 'readonly'}
                      />
                    </div>
                  </div>
                </div>

                <div className="info-section">
                  <h4>Bio</h4>
                  <div className="form-group">
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={isEditing ? 'editable' : 'readonly'}
                      rows="4"
                      placeholder="Ceritakan sedikit tentang diri Anda..."
                    />
                  </div>
                </div>

                <div className="info-section">
                  <h4>Minat & Keahlian</h4>
                  <div className="form-group">
                    <label>Keahlian</label>
                    <input
                      type="text"
                      name="skills"
                      value={formData.skills.join(', ')}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        skills: e.target.value.split(',').map(s => s.trim()).filter(s => s)
                      }))}
                      disabled={!isEditing}
                      className={isEditing ? 'editable' : 'readonly'}
                      placeholder="Contoh: Web Development, Design, Marketing"
                    />
                  </div>
                  <div className="form-group">
                    <label>Minat</label>
                    <input
                      type="text"
                      name="interests"
                      value={formData.interests.join(', ')}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        interests: e.target.value.split(',').map(i => i.trim()).filter(i => i)
                      }))}
                      disabled={!isEditing}
                      className={isEditing ? 'editable' : 'readonly'}
                      placeholder="Contoh: Teknologi, Pendidikan, Lingkungan"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="notifications-settings">
                <h4>Pengaturan Notifikasi</h4>
                <div className="notification-item">
                  <div className="notification-info">
                    <h5>Email Notifikasi</h5>
                    <p>Terima notifikasi melalui email untuk update penting</p>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.email}
                      onChange={(e) => handleNotificationChange('email', e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h5>Notifikasi Event</h5>
                    <p>Dapatkan informasi event baru yang sesuai dengan minat Anda</p>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.events}
                      onChange={(e) => handleNotificationChange('events', e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h5>Notifikasi Pembayaran</h5>
                    <p>Pemberitahuan untuk status pembayaran dan transaksi</p>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.payments}
                      onChange={(e) => handleNotificationChange('payments', e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div className="notification-info">
                    <h5>Push Notifikasi</h5>
                    <p>Notifikasi real-time di browser (coming soon)</p>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={notifications.push}
                      onChange={(e) => handleNotificationChange('push', e.target.checked)}
                      disabled
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="security-settings">
                <h4>Keamanan Akun</h4>
                <div className="security-item">
                  <div className="security-info">
                    <h5>Ubah Password</h5>
                    <p>Perbarui password Anda secara berkala untuk keamanan</p>
                  </div>
                  <button 
                    className="btn btn-outline"
                    onClick={handlePasswordChange}
                  >
                    <FaLock /> Ubah Password
                  </button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h5>Two-Factor Authentication</h5>
                    <p>Tambahkan lapisan keamanan ekstra (coming soon)</p>
                  </div>
                  <button 
                    className="btn btn-outline"
                    disabled
                  >
                    <FaLock /> Aktifkan 2FA
                  </button>
                </div>

                <div className="security-item">
                  <div className="security-info">
                    <h5>Login History</h5>
                    <p>Lihat aktivitas login terakhir Anda</p>
                  </div>
                  <button 
                    className="btn btn-outline"
                    onClick={() => alert('Fitur login history akan segera hadir!')}
                  >
                    <FaHistory /> Lihat Riwayat
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="activity-log">
                <h4>Riwayat Aktivitas</h4>
                <div className="activity-list">
                  <div className="activity-item">
                    <div className="activity-icon">
                      <FaCalendarAlt />
                    </div>
                    <div className="activity-content">
                      <h5>Bergabung dengan ActivistHub</h5>
                      <p>{stats.joinedDate}</p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">
                      <FaAward />
                    </div>
                    <div className="activity-content">
                      <h5>Mengikuti {stats.totalEvents} Event</h5>
                      <p>Total event yang telah Anda ikuti</p>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">
                      <FaCreditCard />
                    </div>
                    <div className="activity-content">
                      <h5>Total Pengeluaran</h5>
                      <p>Rp {stats.totalSpent.toLocaleString('id-ID')} untuk pembayaran event</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
