import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";
import "./MyFooter.css";

const MyFooter = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    platform: [
      { name: "Tentang Kami", path: "/about" },
      { name: "Program Kami", path: "/courses" },
      { name: "FAQ", path: "/faq" },
      { name: "Kontak", path: "/contact" },
    ],
    courses: [
      { name: "Cari Kursus", path: "/dashboard" },
      { name: "Buat Kursus", path: "/create-course" },
    ],
    support: [
      { name: "Panduan Belajar", path: "/guide" },
      { name: "Kebijakan Privasi", path: "/privacy" },
      { name: "Syarat & Ketentuan", path: "/terms" },
    ],
  };

  const socialLinks = [
    { icon: <FaFacebookF />, name: "Facebook", },
    { icon: <FaTwitter />, name: "Twitter",},
    { icon: <FaInstagram />, name: "Instagram",  },
    { icon: <FaLinkedinIn />, name: "LinkedIn",  },
    { icon: <FaYoutube />, name: "YouTube",  },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="logo-icon">
                  <FaHeart />
                </div>
                <span className="logo-text">Education</span>
              </div>
              <p className="footer-description">
                Platform digital yang menghubungkan siswa dan pengajar dengan
                program pendidikan untuk menciptakan masa depan yang lebih cerah.
              </p>
              <div className="footer-social">
                <h4>Ikuti Kami</h4>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="social-link"
                      aria-label={social.name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="footer-links-section">
              <div className="links-column">
                <h3>Platform</h3>
                <ul className="footer-links">
                  {footerLinks.platform.map((link, index) => (
                    <li key={index}>
                      <Link to={link.path}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="links-column">
                <h3>Kursus</h3>
                <ul className="footer-links">
                  {footerLinks.courses.map((link, index) => (
                    <li key={index}>
                      <Link to={link.path}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="links-column">
                <h3>Dukungan</h3>
                <ul className="footer-links">
                  {footerLinks.support.map((link, index) => (
                    <li key={index}>
                      <Link to={link.path}>{link.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="footer-contact">
              <h3>Hubungi Kami</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <FaEnvelope />
                  <span>info@activisthub.id</span>
                </div>
                <div className="contact-item">
                  <FaPhone />
                  <span>+62 857-2407-3570</span>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt />
                  <span>Depok, Indonesia</span>
                </div>
              </div>

              <div className="newsletter">
                <h4>Newsletter</h4>
                <p>Dapatkan update kursus terbaru</p>
                <form className="newsletter-form">
                  <input type="email" placeholder="Email Anda" required />
                  <button type="submit">Subscribe</button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>
                © {currentYear} ActivistHub Education. Dibuat dengan{" "}
                <FaHeart className="heart-icon" /> untuk Pendidikan Indonesia
              </p>
            </div>
            <div className="footer-bottom-links">
              <Link to="/privacy">Kebijakan Privasi</Link>
              <span className="separator">|</span>
              <Link to="/terms">Syarat & Ketentuan</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-decoration">
        <div className="footer-shape shape-1"></div>
        <div className="footer-shape shape-2"></div>
        <div className="footer-shape shape-3"></div>
      </div>
    </footer>
  );
};

export default MyFooter;
