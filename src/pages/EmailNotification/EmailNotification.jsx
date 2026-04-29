import React, { useState } from 'react';
import './EmailNotification.css';

const EmailNotification = () => {
  const [emailSettings, setEmailSettings] = useState({
    registrationEmails: true,
    eventReminderEmails: true,
    newsletterEmails: false,
    updateEmails: true
  });

  const handleToggle = (setting) => {
    setEmailSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const handleSave = () => {
    localStorage.setItem('emailSettings', JSON.stringify(emailSettings));
    alert('Pengaturan email berhasil disimpan!');
  };

  return (
    <div className="email-notification-container">
      <div className="email-notification-card">
        <div className="email-notification-header">
          <h2>Pengaturan Notifikasi Email</h2>
          <p>Kelola preferensi notifikasi email Anda</p>
        </div>

        <div className="email-settings-list">
          <div className="email-setting-item">
            <div className="setting-info">
              <h3>Email Registrasi</h3>
              <p>Dapatkan notifikasi saat pengguna baru mendaftar</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={emailSettings.registrationEmails}
                onChange={() => handleToggle('registrationEmails')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="email-setting-item">
            <div className="setting-info">
              <h3>Reminder Event</h3>
              <p>Ingatkan tentang event yang akan datang</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={emailSettings.eventReminderEmails}
                onChange={() => handleToggle('eventReminderEmails')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="email-setting-item">
            <div className="setting-info">
              <h3>Newsletter</h3>
              <p>Dapatkan update dan berita terbaru dari ActivistHub</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={emailSettings.newsletterEmails}
                onChange={() => handleToggle('newsletterEmails')}
              />
              <span className="slider"></span>
            </label>
          </div>

          <div className="email-setting-item">
            <div className="setting-info">
              <h3>Update Sistem</h3>
              <p>Dapatkan notifikasi tentang pembaruan sistem</p>
            </div>
            <label className="toggle-switch">
              <input
                type="checkbox"
                checked={emailSettings.updateEmails}
                onChange={() => handleToggle('updateEmails')}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="email-actions">
          <button className="btn-save" onClick={handleSave}>
            Simpan Pengaturan
          </button>
        </div>

        <div className="email-info">
          <h3>Informasi Email</h3>
          <p>Email kami menggunakan EmailJS untuk pengiriman notifikasi. Pastikan Anda telah mengkonfigurasi EmailJS dengan benar:</p>
          <ul>
            <li>Public Key: Diperlukan untuk inisialisasi EmailJS</li>
            <li>Service ID: ID layanan email Anda</li>
            <li>Template ID: ID template email yang sudah disiapkan</li>
          </ul>
          <p>
            <strong>Catatan:</strong> Untuk penggunaan production, disarankan menggunakan backend service 
            seperti SendGrid, Mailgun, atau layanan email lainnya untuk keamanan yang lebih baik.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailNotification;
