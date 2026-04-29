import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./FAQ.css";
import {
  FaQuestionCircle,
  FaHandsHelping,
  FaCalendarAlt,
  FaCog,
  FaEnvelope,
  FaComments,
  FaWhatsapp,
  FaBook,
  FaVideo,
  FaShieldAlt,
  FaFileContract,
  FaGraduationCap,
  FaChalkboardTeacher,
  FaUserGraduate,
  FaSchool,
  FaCertificate,
  FaLaptop,
  FaMoneyBillWave,
} from "react-icons/fa";

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("general");
  const [expandedItems, setExpandedItems] = useState([]);

  const toggleItem = (index) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const categories = [
    {
      id: "general",
      name: "Umum",
      icon: <FaQuestionCircle />,
      description: "Pertanyaan dasar tentang layanan pendidikan",
    },
    {
      id: "student",
      name: "Siswa",
      icon: <FaUserGraduate />,
      description: "Informasi untuk para siswa dan mahasiswa",
    },
    {
      id: "teacher",
      name: "Guru",
      icon: <FaChalkboardTeacher />,
      description: "Panduan untuk para pengajar",
    },
    {
      id: "courses",
      name: "Kursus",
      icon: <FaGraduationCap />,
      description: "Informasi tentang program kursus",
    },
  ];

  const faqData = {
    general: [
      {
        question: "Apa itu ActivistHub Education?",
        answer:
          "ActivistHub Education adalah platform pendidikan digital yang menyediakan berbagai program pembelajaran untuk siswa, guru, dan masyarakat umum. Platform ini menawarkan kursus gratis, beasiswa, dan pelatihan skill untuk meningkatkan kualitas pendidikan di Indonesia.",
      },
      {
        question: "Apakah menggunakan ActivistHub Education gratis?",
        answer:
          "Ya, sebagian besar program pendidikan di ActivistHub sepenuhnya gratis. Tersedia kursus dasar, materi pembelajaran, dan program beasiswa tanpa biaya. Untuk program premium seperti bootcamp intensif, tersedia dengan biaya yang sangat terjangkau.",
      },
      {
        question: "Bagaimana cara saya bergabung dengan program pendidikan?",
        answer:
          "Klik tombol 'Daftar' di halaman utama, pilih peran sebagai siswa atau guru, lengkapi profil Anda, dan Anda sudah bisa mulai mengakses berbagai program pembelajaran yang tersedia.",
      },
      {
        question: "Apakah data saya aman di ActivistHub Education?",
        answer:
          "Kami sangat serius dalam melindungi privasi Anda. Semua data pribadi dan akademik dienkripsi dengan standar keamanan tertinggi dan kami tidak akan pernah membagikan informasi Anda kepada pihak ketiga tanpa izin Anda.",
      },
      {
        question: "Di mana saja program pendidikan tersedia?",
        answer:
          "Saat ini program pendidikan tersedia di lebih dari 50 kota di seluruh Indonesia, baik online maupun offline. Kami terus berkembang untuk mencakup seluruh nusantara.",
      },
    ],
    student: [
      {
        question: "Bagaimana cara mencari kursus yang sesuai?",
        answer:
          "Setelah login, Anda bisa menggunakan fitur pencarian di halaman Kursus. Filter berdasarkan kategori, tingkat kesulitan, atau format (online/offline) untuk menemukan kursus yang sesuai dengan kebutuhan Anda.",
      },
      {
        question: "Apa saja persyaratan untuk mendaftar kursus?",
        answer:
          "Persyaratan bervariasi tergantung jenis kursus. Umumnya Anda harus berusia minimal 15 tahun, memiliki email aktif, dan memiliki komitmen untuk menyelesaikan kursus hingga akhir.",
      },
      {
        question: "Bagaimana cara mengundurkan diri dari kursus?",
        answer:
          "Anda bisa mengundurkan diri melalui halaman profil Anda di bagian 'Kursus Saya'. Klik tombol 'Undur Diri' pada kursus yang ingin dibatalkan. Disarankan untuk mengundurkan diri minimal 48 jam sebelum kursus dimulai.",
      },
      {
        question: "Apakah saya akan mendapatkan sertifikat?",
        answer:
          "Ya, untuk kursus yang diselesaikan dengan nilai minimal 70% dan kehadiran minimal 80%, Anda akan mendapatkan sertifikat digital yang bisa diunduh dari profil Anda.",
      },
      {
        question: "Bagaimana cara melihat riwayat pembelajaran saya?",
        answer:
          "Riwayat pembelajaran Anda bisa dilihat di halaman profil pada bagian 'Statistik' atau 'Riwayat Kursus'. Di sana Anda bisa melihat semua kursus yang pernah diikuti beserta progress dan sertifikat yang diperoleh.",
      },
    ],
    teacher: [
      {
        question: "Bagaimana cara menjadi pengajar?",
        answer:
          "Daftar sebagai pengguna terlebih dahulu, lalu kunjungi halaman profil dan klik 'Daftar sebagai Pengajar'. Upload dokumen kualifikasi Anda, tunggu proses verifikasi dari tim kami (biasanya 2-3 hari kerja).",
      },
      {
        question: "Apa saja fitur yang tersedia untuk pengajar?",
        answer:
          "Pengajar bisa membuat dan mengelola kursus, melihat statistik siswa, mengirim tugas, memberikan nilai, mengakses dashboard analitik, dan mengelola materi pembelajaran.",
      },
      {
        question: "Apakah ada biaya untuk membuat kursus?",
        answer:
          "Kursus dasar gratis untuk maksimal 30 siswa. Untuk kursus dengan lebih dari 30 siswa atau fitur premium seperti sertifikat resmi, tersedia paket berbayar yang sangat terjangkau.",
      },
      {
        question: "Bagaimana cara menilai siswa?",
        answer:
          "Sistem kami menyediakan berbagai alat penilaian seperti quiz, tugas, dan ujian. Anda bisa memberikan nilai secara otomatis atau manual, dan siswa bisa melihat progress mereka secara real-time.",
      },
      {
        question: "Bisakah saya menghapus kursus yang sudah dibuat?",
        answer:
          "Ya, Anda bisa menghapus kursus selama belum ada siswa yang mendaftar. Jika sudah ada siswa, Anda hanya bisa mengarsipkan kursus dan sistem akan otomatis memberitahu semua siswa.",
      },
    ],
    courses: [
      {
        question: "Bagaimana cara mengakses materi kursus?",
        answer:
          "Setelah login dan mendaftar kursus, Anda bisa mengakses materi melalui halaman 'Kursus Saya'. Klik kursus yang ingin dipelajari, dan semua materi akan tersedia untuk diakses kapan saja.",
      },
      {
        question: "Apa yang harus dilakukan jika mengalami masalah teknis saat belajar?",
        answer:
          "Cek koneksi internet Anda dan pastikan browser yang digunakan sudah update. Jika masih bermasalah, gunakan fitur 'Bantuan Teknis' di dashboard atau hubungi tim support kami.",
      },
      {
        question: "Kenapa video kursus tidak bisa diputar?",
        answer:
          "Pastikan koneksi internet Anda stabil dan browser mendukung video playback. Coba refresh halaman atau gunakan browser lain. Jika masih tidak bisa, laporkan melalui fitur 'Laporkan Masalah'.",
      },
      {
        question: "Apakah kursus tersedia dalam bentuk aplikasi mobile?",
        answer:
          "Saat ini kursus tersedia sebagai website responsive yang optimal di mobile. Aplikasi mobile khusus untuk pembelajaran sedang dalam pengembangan dan akan segera dirilis.",
      },
      {
        question: "Bagaimana cara mengunduh sertifikat kursus?",
        answer:
          "Setelah menyelesaikan kursus dengan syarat minimal 70% nilai dan 80% kehadiran, sertifikat akan otomatis tersedia di halaman profil Anda. Klik 'Unduh Sertifikat' untuk mendapatkan file PDF.",
      },
    ],
  };

  const currentFAQs = faqData[activeCategory] || [];

  return (
    <div className="faq-container">
      <section className="faq-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Pusat Bantuan Pendidikan</h1>
            <p>
              Temukan jawaban untuk pertanyaan yang sering diajukan tentang
              layanan pendidikan ActivistHub
            </p>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="categories-grid">
            {categories.map((category) => (
              <div
                key={category.id}
                className={`category-card ${activeCategory === category.id ? "active" : ""}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-items-section">
        <div className="container">
          <div className="faq-list">
            {currentFAQs.map((item, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question" onClick={() => toggleItem(index)}>
                  <h3>{item.question}</h3>
                  <span
                    className={`toggle-icon ${expandedItems.includes(index) ? "expanded" : ""}`}
                  >
                    ?
                  </span>
                </div>
                <div
                  className={`faq-answer ${expandedItems.includes(index) ? "expanded" : ""}`}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-support-section">
        <div className="container">
          <div className="support-content">
            <h2>Masih Butuh Bantuan Pendidikan?</h2>
            <p>
              Tim support pendidikan kami siap membantu Anda 24/7. Jangan ragu untuk
              menghubungi kami jika pertanyaan Anda belum terjawab di FAQ.
            </p>
            <div className="support-options">
              <div className="support-option">
                <div className="support-icon">
                  <FaEnvelope />
                </div>
                <h3>Email Support</h3>
                <p>education@activisthub.id</p>
                <span>Respons dalam 24 jam</span>
              </div>
              <div className="support-option">
                <div className="support-icon">
                  <FaComments />
                </div>
                <h3>Live Chat</h3>
                <p>Senin - Jumat, 08:00 - 20:00</p>
                <span>Respons langsung</span>
              </div>
              <div className="support-option">
                <div className="support-icon">
                  <FaWhatsapp />
                </div>
                <h3>WhatsApp</h3>
                <p>+62 831-7499-7982</p>
                <span>Respons cepat</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default FAQ;
