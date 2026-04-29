import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Impact.css";
import { FaUserTie } from "react-icons/fa";
import { TbActivityHeartbeat } from "react-icons/tb";
import { GiHeavyCollar } from "react-icons/gi";
import { FaTree } from "react-icons/fa6";
import { IoEarthSharp } from "react-icons/io5";
import { MdMoreTime } from "react-icons/md";
import { FaUserCircle, FaUserAstronaut } from "react-icons/fa";
import { FaGraduationCap, FaBook, FaChalkboardTeacher, FaSchool, FaUsers, FaCertificate } from "react-icons/fa";

const Impact = () => {
  const navigate = useNavigate();
  const [animatedNumbers, setAnimatedNumbers] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
    schools: 0,
    graduates: 0,
    certificates: 0,
  });

  const checkUserLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    return user;
  };

  const handleStartAction = () => {
    const user = checkUserLogin();
    if (user) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  const targetNumbers = {
    students: 15420,
    teachers: 850,
    courses: 1200,
    schools: 500,
    graduates: 10000,
    certificates: 45000,
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    const animateNumbers = () => {
      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setAnimatedNumbers({
          students: Math.floor(targetNumbers.students * progress),
          teachers: Math.floor(targetNumbers.teachers * progress),
          courses: Math.floor(targetNumbers.courses * progress),
          schools: Math.floor(targetNumbers.schools * progress),
          graduates: Math.floor(targetNumbers.graduates * progress),
          certificates: Math.floor(targetNumbers.certificates * progress),
        });

        if (currentStep >= steps) {
          clearInterval(interval);
        }
      }, stepDuration);
    };

    const timer = setTimeout(animateNumbers, 500);
    return () => clearTimeout(timer);
  }, []);

  const educationCategories = [
    {
      icon: "https://statik.unesa.ac.id/profileunesa_konten_statik%2Fuploads%2Fs2dikdas.pasca.unesa.ac.id/thumbnail/1d070f45-a882-4210-8985-6733ac625643.jpg",
      title: "Pendidikan Dasar",
      description: "Program baca tulis, hitung, dan dasar-dasar ilmu pengetahuan",
      percentage: 35,
      color: "#22c55e",
    },
    {
      icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2F2HpIkQ4b6UFjv6NLT-oUH-ZePrADQhIJA&s",
      title: "Pendidikan Menengah",
      description: "Matematika, sains, dan persiapan untuk jenjang lebih tinggi",
      percentage: 25,
      color: "#0ea5e9",
    },
    {
      icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbOvPujB0Jbuu9v01SR_a-O9TL0p9obEUyLw&s",
      title: "Pendidikan Tinggi",
      description: "Universitas, politeknik, dan pengembangan skill profesional",
      percentage: 20,
      color: "#f59e0b",
    },
    {
      icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScX0OD_1GtDo-hqLo7N9sdOrn1PqyNgprt4Q&s",
      title: "Pelatihan Vokasional",
      description: "Skill teknis, entrepreneurship, dan life skills development",
      percentage: 20,
      color: "#8b5cf6",
    },
  ];

  const recentEducation = [
    {
      date: "15 Maret 2025",
      title: "Workshop Digital Marketing",
      location: "Jakarta",
      impact: "50 siswa terlatih",
      volunteers: 15,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiLmT_uzlW06ZiTttQ7dQx0wzHrs9L9NMpxw&s",
    },
    {
      date: "10 Maret 2025",
      title: "Program Beasiswa Prestasi",
      location: "Bandung",
      impact: "100 siswa terbantu",
      volunteers: 25,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLW_2sQOFetJmJqUpdPBkxbCCQH8ydYJgaVw&s",
    },
    {
      date: "5 Maret 2025",
      title: "Pelatihan Coding Bootcamp",
      location: "Surabaya",
      impact: "30 alumni siap kerja",
      volunteers: 20,
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMHAGermqF3sqTg7eCuBBVeYH2J3VnJFyA7Q&s",
    },
    {
      date: "28 Februari 2025",
      title: "Bimbing Karir Siswa",
      location: "Yogyakarta",
      impact: "200 siswa mendapat bimbing",
      volunteers: 30,
      image:
        "https://www.lp3i.ac.id/wp-content/uploads/2023/02/5-cara-3.jpg",
    },
  ];

  return (
    <div className="impact-container">
      <section className="impact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Layanan Pendidikan Kita</h1>
            <p>
              Setiap ilmu yang dibagikan menciptakan masa depan yang lebih baik. Lihat bagaimana
              program pendidikan kami menginspirasi generasi muda Indonesia.
            </p>
          </div>
        </div>
      </section>

      <section className="main-stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">
                <FaGraduationCap />
              </div>
              <div className="stat-number">
                {animatedNumbers.students.toLocaleString("id-ID")}+
              </div>
              <div className="stat-label">Siswa Aktif</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FaChalkboardTeacher />
              </div>
              <div className="stat-number">
                {animatedNumbers.teachers.toLocaleString("id-ID")}+
              </div>
              <div className="stat-label">Guru Pengajar</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FaBook />
              </div>
              <div className="stat-number">
                {animatedNumbers.courses.toLocaleString("id-ID")}+
              </div>
              <div className="stat-label">Kursus Tersedia</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FaSchool />
              </div>
              <div className="stat-number">
                {animatedNumbers.schools.toLocaleString("id-ID")}+
              </div>
              <div className="stat-label">Sekolah Terdaftar</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FaUsers />
              </div>
              <div className="stat-number">
                {animatedNumbers.graduates.toLocaleString("id-ID")}+
              </div>
              <div className="stat-label">Alumni Sukses</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <FaCertificate />
              </div>
              <div className="stat-number">
                {animatedNumbers.certificates.toLocaleString("id-ID")}+
              </div>
              <div className="stat-label">Sertifikat Diterbitkan</div>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Kategori Pendidikan</h2>
            <p>Sebaran layanan pendidikan kita berdasarkan berbagai jenjang</p>
          </div>
          <div className="categories-grid">
            {educationCategories.map((category, index) => (
              <div key={index} className="category-card">
                <div
                  className="category-icon"
                  style={{ color: category.color }}
                >
                  {category.icon.startsWith("http") ? (
                    <img
                      src={category.icon}
                      alt={category.title}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "50%",
                      }}
                    />
                  ) : (
                    category.icon
                  )}
                </div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${category.percentage}%`,
                      backgroundColor: category.color,
                    }}
                  ></div>
                </div>
                <span className="percentage">{category.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="recent-impacts">
        <div className="container">
          <div className="section-header">
            <h2>Kegiatan Terkini</h2>
            <p>Program-program pendidikan yang baru saja kita selenggarakan</p>
          </div>
          <div className="impacts-timeline">
            {recentEducation.map((education, index) => (
              <div key={index} className="impact-item">
                <div className="impact-date">
                  <div className="date-badge">
                    {education.date.split(" ")[0]}
                    <span>{education.date.split(" ")[1]}</span>
                  </div>
                </div>
                <div className="impact-content">
                  <div className="impact-image">
                    {education.image.startsWith("http") ? (
                      <img
                        src={education.image}
                        alt={education.title}
                        style={{
                          width: "100%",
                          height: "150px",
                          objectFit: "cover",
                          borderRadius: "12px",
                        }}
                      />
                    ) : (
                      <span>{education.image}</span>
                    )}
                  </div>
                  <div className="impact-info">
                    <h3>{education.title}</h3>
                    <div className="impact-meta">
                      <span className="location">📍 {education.location}</span>
                      <span className="volunteers">
                        👥 {education.volunteers} pengajar
                      </span>
                    </div>
                    <p className="impact-result">{education.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>Cerita dari Siswa & Guru</h2>
            <p>Pengalaman inspiratif dari mereka yang terlibat dalam program pendidikan</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Program pendidikan gratis dari ActivistHub membantu saya meraih mimpi.
                  Sekarang saya bisa kuliah tanpa harus khawatir biaya."
                </p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <FaUserCircle />
                </div>
                <div className="author-info">
                  <h4>Ahmad Rizki</h4>
                  <span>Siswa, Jakarta</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Sebagai guru, saya merasa terbantu dengan adanya platform ini.
                  Banyak siswa yang jadi lebih termotivasi dalam belajar."
                </p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <FaUserCircle />
                </div>
                <div className="author-info">
                  <h4>Ibu Siti Nurjanah</h4>
                  <span>Guru, Bandung</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>
                  "Pelatihan coding bootcamp membantu saya mendapatkan pekerjaan impian.
                  Terima kasih untuk program yang sangat bermanfaat ini!"
                </p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <FaUserCircle />
                </div>
                <div className="author-info">
                  <h4>Budi Santoso</h4>
                  <span>Alumni, Surabaya</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Bergabung dengan Gerakan Pendidikan</h2>
            <p>
              Jadilah bagian dari revolusi pendidikan ini. Mulailah
              perjalananmu sebagai agen perubahan hari ini!
            </p>
            <div className="cta-buttons">
              <button className="btn-primary" onClick={handleStartAction}>
                Mulai Belajar
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;
