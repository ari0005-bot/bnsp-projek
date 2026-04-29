import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import { getUsers, createUser } from "../../services/api";
import { sendRegistrationEmail } from "../../services/emailService";
import RegionSelector from "../../components/RegionSelector/RegionSelector";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "volunteer",
    phone: ""
  });
  const [loading, setLoading] = useState(false);
  const [regionData, setRegionData] = useState({
    province: "",
    city: "",
    provinceName: "",
    isValid: false
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Password tidak cocok!");
      return;
    }

    if (!regionData.isValid) {
      alert("Silakan pilih provinsi dan kota dengan lengkap!");
      return;
    }

    if (!formData.phone.trim()) {
      alert("Nomor telepon wajib diisi!");
      return;
    }

    setLoading(true);

    try {
      const { data: users } = await getUsers();
      const existingUser = users.find((u) => u.email === formData.email);

      if (existingUser) {
        alert("Email sudah terdaftar!");
        return;
      }

      const newUser = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        phone: formData.phone,
        province: regionData.province,
        city: regionData.city,
        provinceName: regionData.provinceName,
        createdAt: new Date().toISOString(),
      };

      console.log("Mendaftarkan user:", newUser);

      try {
        const response = await createUser(newUser);
        console.log("Response dari API:", response.data);

        // Kirim email notifikasi
        const emailResult = await sendRegistrationEmail(newUser);
        if (emailResult.success) {
          console.log("Email notifikasi terkirim");
        } else {
          console.warn("Email gagal terkirim:", emailResult.message);
        }

        alert("Registrasi berhasil! Silakan cek email Anda untuk notifikasi.");
        navigate("/login");
      } catch (error) {
        console.error("Register Error:", error);
        
        try {
          const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
          const existingUser = existingUsers.find((u) => u.email === formData.email);
          
          if (existingUser) {
            alert("Email sudah terdaftar!");
            setLoading(false);
            return;
          }
          
          existingUsers.push(newUser);
          localStorage.setItem("users", JSON.stringify(existingUsers));
          
          // Kirim email notifikasi untuk localStorage registration
          const emailResult = await sendRegistrationEmail(newUser);
          if (emailResult.success) {
            console.log("Email notifikasi terkirim");
          } else {
            console.warn("Email gagal terkirim:", emailResult.message);
          }
          
          alert("Registrasi berhasil! Silakan cek email Anda untuk notifikasi.");
          navigate("/login");
        } catch (localStorageError) {
          console.error("LocalStorage Error:", localStorageError);
          alert("Terjadi kesalahan saat menyimpan data.");
        }
        setLoading(false);
      }
    } catch (error) {
      console.error("Fatal Error:", error);
      alert("Terjadi kesalahan yang tidak terduga.");
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="register-container">
        <div className="register-card">
          <div className="register-header">
            <h2>ActivistHub</h2>
            <p>Buat Akun Baru</p>
          </div>

          <form className="register-form" onSubmit={handleRegister}>
            <div className="form-group">
              <label htmlFor="name">Nama Lengkap</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="email@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Minimal 6 karakter"
                value={formData.password}
                onChange={handleChange}
                minLength="6"
                required
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Konfirmasi Password</label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="Ulangi password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength="6"
                required
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Daftar Sebagai</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="role-select"
              >
                <option value="volunteer">Volunteer</option>
                <option value="organizer">Organizer</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="phone">Nomor Telepon</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="08123456789"
                value={formData.phone}
                onChange={handleChange}
                required
                autoComplete="tel"
              />
            </div>

            <RegionSelector
              onRegionChange={setRegionData}
              required={true}
            />

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn-register" 
                disabled={loading}
                onTouchStart={(e) => {
                  e.preventDefault();
                }}
              >
                {loading ? "Mendaftar..." : "Daftar Sekarang"}
              </button>
            </div>
          </form>

          <div className="register-footer">
            <p>
              Sudah punya akun?{" "}
              <a href="/login" className="login-link">
                Masuk di sini
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
