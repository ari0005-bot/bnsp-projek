import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./MyNavbar.css";

const MyNavbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-top">
        <Link to="/" className="nav-logo">
          ActivistHub Education
        </Link>

        <div className="nav-actions">
          {user ? (
            <div className="user-actions">
              <div className="user-profile">
                {user.email && (
                  <img
                    src={`https://i.pravatar.cc/40?u=${user.email}`}
                    alt="profil"
                    className="nav-avatar"
                    title={user.name || user.email}
                  />
                )}
                <button className="btn-logout" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="guest-actions">
              <Link to="/login" className="nav-link nav-action-link">
                Masuk
              </Link>
              
              <Link to="/register" className="btn-login">
                Daftar Gratis
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="navbar-bottom">
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Beranda
          </Link>
          <Link to="/about" className="nav-link">
            Tentang Kami
          </Link>
          <Link to="/impact" className="nav-link">
            Layanan Pendidikan
          </Link>
          <Link to="/faq" className="nav-link">
            FAQ Pendidikan
          </Link>
          <Link to="/contact" className="nav-link">
            Kontak
          </Link>
        </div>

        {user && (
          <div className="user-nav-links">
            {user.role === 'admin' && (
              <Link to="/admin-dashboard" className="nav-link nav-action-link">
                Admin Dashboard
              </Link>
            )}
            {user.role === 'organizer' && (
              <Link to="/dashboard" className="nav-link nav-action-link">
                Dashboard Pengajar
              </Link>
            )}
            {user.role === 'volunteer' && (
              <Link to="/dashboard" className="nav-link nav-action-link">
                Dashboard Siswa
              </Link>
            )}
            
            {(user.role === 'volunteer' || user.role === 'organizer') && (
              <Link to="/my-courses" className="nav-link nav-action-link">
                Kursus Saya
              </Link>
            )}
            
            <Link to="/profile" className="nav-link nav-action-link">
              Profil
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default MyNavbar;
