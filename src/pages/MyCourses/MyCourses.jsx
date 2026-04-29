import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPlay, FaBook, FaClock, FaCheckCircle, FaLock, FaDownload, FaCertificate, FaStar, FaUser, FaCalendarAlt, FaVideo, FaFileAlt, FaQuestionCircle, FaTrophy, FaMedal, FaAward } from 'react-icons/fa';
import './MyCourses.css';

const MyCourses = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('courses');
  const [loading, setLoading] = useState(true);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState(null);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (userData.email) {
      setUser(userData);
      fetchEnrolledCourses(userData.email);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchEnrolledCourses = (userEmail) => {
    try {
      const mockEnrolledCourses = [
        {
          id: 1,
          title: 'Web Development Masterclass',
          description: 'Belajar web development dari dasar hingga advanced dengan React, Node.js, dan modern web technologies.',
          instructor: 'John Developer',
          category: 'programming',
          price: 750000,
          duration: '8 minggu',
          level: 'Intermediate',
          rating: 4.8,
          image: 'https://picsum.photos/400/250?random=1',
          enrolledAt: '2024-03-15',
          progress: 50,
          totalLessons: 10,
          completedLessons: 5,
          certificate: false,
          status: 'active',
          lastAccessed: '2024-04-20',
          nextLesson: 'React Hooks Deep Dive',
          tags: ['React', 'Node.js', 'JavaScript', 'HTML', 'CSS'],
          lessons: [
            {
              id: 1,
              title: 'Quiz: Introduction to Web Development',
              duration: '15 menit',
              type: 'quiz',
              completed: true,
              quizCompleted: true,
              hasDownload: false
            },
            {
              id: 2,
              title: 'Quiz: HTML & CSS Fundamentals',
              duration: '20 menit',
              type: 'quiz',
              completed: true,
              quizCompleted: true,
              hasDownload: false
            },
            {
              id: 3,
              title: 'Quiz: JavaScript Basics',
              duration: '25 menit',
              type: 'quiz',
              completed: true,
              quizCompleted: true,
              hasDownload: false
            },
            {
              id: 4,
              title: 'Quiz: React Components',
              duration: '20 menit',
              type: 'quiz',
              completed: true,
              quizCompleted: false,
              hasDownload: false
            },
            {
              id: 5,
              title: 'Quiz: React Hooks Deep Dive',
              duration: '25 menit',
              type: 'quiz',
              completed: true,
              quizCompleted: false,
              hasDownload: false
            },
            {
              id: 6,
              title: 'Quiz: State Management with Redux',
              duration: '20 menit',
              type: 'quiz',
              completed: false,
              quizCompleted: false,
              hasDownload: false
            },
            {
              id: 7,
              title: 'Quiz: Building REST APIs',
              duration: '25 menit',
              type: 'quiz',
              completed: false,
              quizCompleted: false,
              hasDownload: false
            },
            {
              id: 8,
              title: 'Quiz: Advanced JavaScript Patterns',
              duration: '20 menit',
              type: 'quiz',
              completed: false,
              quizCompleted: false,
              hasDownload: false
            },
            {
              id: 9,
              title: 'Quiz: Performance Optimization',
              duration: '15 menit',
              type: 'quiz',
              completed: false,
              quizCompleted: false,
              hasDownload: false
            },
            {
              id: 10,
              title: 'Quiz: Final Assessment',
              duration: '30 menit',
              type: 'quiz',
              completed: false,
              quizCompleted: false,
              hasDownload: false
            }
          ]
        },
        {
          id: 2,
          title: 'UI/UX Design Fundamentals',
          description: 'Pelajari prinsip desain UI/UX, user research, dan membuat interface yang menarik dan user-friendly.',
          instructor: 'Sarah Designer',
          category: 'design',
          price: 500000,
          duration: '6 minggu',
          level: 'Beginner',
          rating: 4.9,
          image: 'https://picsum.photos/400/250?random=2',
          enrolledAt: '2024-02-10',
          progress: 100,
          totalLessons: 36,
          completedLessons: 36,
          certificate: true,
          status: 'completed',
          lastAccessed: '2024-03-20',
          nextLesson: null,
          tags: ['Figma', 'Adobe XD', 'UI Design', 'UX Research'],
          lessons: [
            {
              id: 1,
              title: 'Introduction to UI/UX Design',
              duration: '20 menit',
              type: 'video',
              completed: true,
              quizCompleted: true
            },
            {
              id: 2,
              title: 'User Research Methods',
              duration: '35 menit',
              type: 'video',
              completed: true,
              quizCompleted: true
            }
          ]
        },
        {
          id: 3,
          title: 'Digital Marketing Strategy',
          description: 'Strategi marketing digital untuk social media, SEO, content marketing, dan paid advertising.',
          instructor: 'Mike Marketer',
          category: 'business',
          price: 600000,
          duration: '4 minggu',
          level: 'Intermediate',
          rating: 4.6,
          image: 'https://picsum.photos/400/250?random=3',
          enrolledAt: '2024-04-01',
          progress: 25,
          totalLessons: 24,
          completedLessons: 6,
          certificate: false,
          status: 'active',
          lastAccessed: '2024-04-25',
          nextLesson: 'Social Media Marketing Basics',
          tags: ['SEO', 'Social Media', 'Google Ads', 'Content Marketing'],
          lessons: [
            {
              id: 1,
              title: 'Marketing Fundamentals',
              duration: '30 menit',
              type: 'video',
              completed: true,
              quizCompleted: true
            },
            {
              id: 2,
              title: 'Social Media Platforms',
              duration: '45 menit',
              type: 'video',
              completed: true,
              quizCompleted: false
            },
            {
              id: 3,
              title: 'Content Strategy',
              duration: '40 menit',
              type: 'video',
              completed: false,
              quizCompleted: false
            }
          ]
        }
      ];

      setEnrolledCourses(mockEnrolledCourses);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching enrolled courses:', error);
      setLoading(false);
    }
  };

  const handleContinueLearning = (course) => {
    setSelectedCourse(course);
    setActiveTab('content');
  };

  const handleLessonClick = (lesson) => {
    // Navigate ke lesson player atau content viewer
    if (lesson.type === 'quiz') {
      if (!lesson.quizCompleted) {
        // Buka quiz modal
        const quizData = generateQuizData(lesson, selectedCourse);
        setCurrentQuiz(quizData);
        setShowQuiz(true);
      } else {
        alert(`Quiz sudah selesai. Skor Anda: 85%`);
      }
    } else {
      alert(`Membuka lesson: ${lesson.title}`);
    }
  };

  const handleStartQuiz = (lesson) => {
    const quizData = generateQuizData(lesson, selectedCourse);
    setCurrentQuiz(quizData);
    setShowQuiz(true);
  };

  const handleQuizSubmit = (quizAnswers) => {
    // Calculate quiz score
    const correctAnswers = quizAnswers.filter(answer => answer.isCorrect).length;
    const totalQuestions = currentQuiz.questions.length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Update lesson completion
    if (score >= 70) { // Passing score 70%
      updateLessonCompletion(currentQuiz.lessonId, true, true);
      updateCourseProgress(selectedCourse.id);
      
      // Check if course is completed
      checkCourseCompletion(selectedCourse.id);
      
      alert(`Selamat! Anda lulus quiz dengan skor ${score}%`);
    } else {
      alert(`Anda belum lulus. Skor Anda: ${score}%. Coba lagi!`);
    }
    
    setShowQuiz(false);
    setCurrentQuiz(null);
  };

  const generateQuizData = (lesson, course) => {
    // Generate quiz questions based on lesson
    const questions = [
      {
        id: 1,
        question: `Apa tujuan utama dari ${lesson.title}?`,
        options: [
          'Meningkatkan skill',
          'Hiburan semata',
          'Tidak ada tujuan',
          'Waktu luang'
        ],
        correctAnswer: 0
      },
      {
        id: 2,
        question: `Berapa durasi normal untuk ${lesson.title}?`,
        options: [
          '15 menit',
          '30 menit',
          '45 menit',
          '60 menit'
        ],
        correctAnswer: 2
      },
      {
        id: 3,
        question: `Apa yang dipelajari di ${lesson.title}?`,
        options: [
          'Teori dasar',
          'Praktik langsung',
          'Keduanya',
          'Tidak ada'
        ],
        correctAnswer: 2
      }
    ];

    return {
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      courseTitle: course.title,
      duration: 15, // 15 menit
      questions: questions
    };
  };

  const updateLessonCompletion = (lessonId, lessonCompleted, quizCompleted) => {
    // Update lesson completion di enrolled courses
    const updatedCourses = enrolledCourses.map(course => {
      if (course.id === selectedCourse.id) {
        const updatedLessons = course.lessons.map(lesson => {
          if (lesson.id === lessonId) {
            return {
              ...lesson,
              completed: lessonCompleted,
              quizCompleted: quizCompleted
            };
          }
          return lesson;
        });
        
        return {
          ...course,
          lessons: updatedLessons,
          completedLessons: updatedLessons.filter(l => l.completed).length
        };
      }
      return course;
    });
    
    setEnrolledCourses(updatedCourses);
    setSelectedCourse(updatedCourses.find(c => c.id === selectedCourse.id));
    
    // Save to localStorage
    localStorage.setItem(`enrolledCourses_${user.email}`, JSON.stringify(updatedCourses));
  };

  const updateCourseProgress = (courseId) => {
    const course = enrolledCourses.find(c => c.id === courseId);
    const calculateProgress = (course) => {
      const completedQuizzes = course.lessons.filter(lesson => lesson.quizCompleted).length;
      const totalQuizzes = course.lessons.length;
      return Math.round((completedQuizzes / totalQuizzes) * 100);
    };
    const progress = calculateProgress(course);
    
    const updatedCourses = enrolledCourses.map(c => {
      if (c.id === courseId) {
        return {
          ...c,
          progress: progress,
          lastAccessed: new Date().toISOString()
        };
      }
      return c;
    });
    
    setEnrolledCourses(updatedCourses);
  };

  const checkCourseCompletion = (courseId) => {
    const course = enrolledCourses.find(c => c.id === courseId);
    const allQuizzesCompleted = course.lessons.every(lesson => lesson.quizCompleted);
    
    if (allQuizzesCompleted && !course.certificate) {
      // Award certificate
      const updatedCourses = enrolledCourses.map(c => {
        if (c.id === courseId) {
          return {
            ...c,
            status: 'completed',
            certificate: true,
            completedAt: new Date().toISOString()
          };
        }
        return c;
      });
      
      setEnrolledCourses(updatedCourses);
      
      // Show certificate earned notification
      setTimeout(() => {
        alert(`🎉 Selamat! Anda telah menyelesaikan kursus "${course.title}" dan mendapatkan sertifikat!`);
      }, 1000);
    }
  };

  const handleDownloadCertificate = (course) => {
    // Simulate certificate download
    alert(`Mengunduh sertifikat untuk: ${course.title}\n\nSertifikat akan diunduh dalam format PDF dengan nama:\nCertificate_${course.title.replace(/\s+/g, '_')}_${user.name}.pdf`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'active':
        return '#3b82f6';
      case 'paused':
        return '#f59e0b';
      default:
        return '#64748b';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Selesai';
      case 'active':
        return 'Aktif';
      case 'paused':
        return 'Dijeda';
      default:
        return 'Tidak Aktif';
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="star filled" />);
    }
    if (hasHalfStar) {
      stars.push(<FaStar key="half" className="star half" />);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<FaStar key={i} className="star empty" />);
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="my-courses-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Memuat kursus Anda...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="my-courses-container">
        <div className="not-logged-in">
          <h2>Anda belum login</h2>
          <p>Silakan login untuk melihat kursus Anda</p>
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
    <div className="my-courses-container">
      <div className="my-courses-header">
        <h1>Kursus Saya</h1>
        <p>Kelola dan lanjutkan pembelajaran Anda</p>
      </div>

      <div className="my-courses-tabs">
        <button 
          className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          <FaBook /> Kursus Saya
        </button>
        <button 
          className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
          onClick={() => setActiveTab('content')}
          disabled={!selectedCourse}
        >
          <FaVideo /> Materi Kursus
        </button>
        <button 
          className={`tab-btn ${activeTab === 'certificates' ? 'active' : ''}`}
          onClick={() => setActiveTab('certificates')}
        >
          <FaCertificate /> Sertifikat
        </button>
      </div>

      {activeTab === 'courses' && (
        <div className="courses-grid">
          {enrolledCourses.length === 0 ? (
            <div className="no-courses">
              <div className="no-courses-icon">
                <FaBook />
              </div>
              <h3>Belum Ada Kursus</h3>
              <p>Anda belum mendaftar kursus apapun. Mulai belajar dengan mendaftar kursus yang tersedia!</p>
              <button 
                className="btn-primary"
                onClick={() => navigate('/courses')}
              >
                Jelajahi Kursus
              </button>
            </div>
          ) : (
            enrolledCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-image">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    onError={(e) => {
                      e.target.src = `https://picsum.photos/400/250?fallback=${course.id}`;
                    }}
                  />
                  <div className="course-status" style={{ background: getStatusColor(course.status) }}>
                    {getStatusText(course.status)}
                  </div>
                </div>
                
                <div className="course-content">
                  <div className="course-header">
                    <h3>{course.title}</h3>
                    <div className="course-meta">
                      <span className="instructor">
                        <FaUser /> {course.instructor}
                      </span>
                      <div className="rating">
                        {renderStars(course.rating)}
                        <span className="rating-number">({course.rating})</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="course-description">{course.description}</p>
                  
                  <div className="course-progress">
                    <div className="progress-info">
                      <span className="progress-text">Progress: {course.progress}%</span>
                      <span className="lessons-info">
                        {course.lessons.filter(l => l.quizCompleted).length} dari {course.lessons.length} quiz selesai
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="course-stats">
                    <div className="stat-item">
                      <FaCalendarAlt className="stat-icon" />
                      <span>Daftar: {new Date(course.enrolledAt).toLocaleDateString('id-ID')}</span>
                    </div>
                    <div className="stat-item">
                      <FaClock className="stat-icon" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="stat-item">
                      <FaPlay className="stat-icon" />
                      <span>Terakhir akses: {new Date(course.lastAccessed).toLocaleDateString('id-ID')}</span>
                    </div>
                  </div>
                  
                  <div className="course-footer">
                    <button 
                      className="btn-continue"
                      onClick={() => handleContinueLearning(course)}
                      disabled={course.status === 'completed'}
                    >
                      {course.status === 'completed' ? (
                        <>
                          <FaCheckCircle /> Lihat Ulang
                        </>
                      ) : (
                        <>
                          <FaPlay /> Lanjutkan Belajar
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'content' && selectedCourse && (
        <div className="course-content-view">
          <div className="content-header">
            <button 
              className="back-btn"
              onClick={() => setActiveTab('courses')}
            >
              ← Kembali ke Kursus
            </button>
            <h2>{selectedCourse.title}</h2>
          </div>

          <div className="lessons-list">
            {selectedCourse.lessons.map((lesson, index) => (
              <div key={lesson.id} className="lesson-item">
                <div className="lesson-number">Pelajaran {index + 1}</div>
                <div className="lesson-content">
                  <div className="lesson-info">
                    <h4>{lesson.title}</h4>
                    <div className="lesson-meta">
                      <span className="lesson-duration">
                        <FaClock /> {lesson.duration}
                      </span>
                      <span className={`lesson-status ${lesson.quizCompleted ? 'completed' : 'pending'}`}>
                        {lesson.quizCompleted ? (
                          <>
                            <FaCheckCircle /> Lulus
                          </>
                        ) : (
                          <>
                            <FaQuestionCircle /> Pending
                          </>
                        )}
                      </span>
                      {lesson.type === 'quiz' && (
                        <div className={`lesson-quiz-status ${lesson.quizCompleted ? 'completed' : 'pending'}`}>
                          <FaQuestionCircle />
                          {lesson.quizCompleted ? 'Quiz Lulus' : 'Quiz Pending'}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="lesson-actions">
                    <button 
                      className={`btn-lesson ${lesson.quizCompleted ? 'completed' : 'pending'}`}
                      onClick={() => handleLessonClick(lesson)}
                    >
                      <FaQuestionCircle />
                      {lesson.quizCompleted ? 'Lihat Hasil' : 'Mulai Quiz'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'certificates' && (
        <div className="certificates-view">
          <h2>Sertifikat Saya</h2>
          <div className="certificates-grid">
            {enrolledCourses.filter(course => course.certificate && course.status === 'completed').length === 0 ? (
              <div className="no-certificates">
                <div className="no-certificates-icon">
                  <FaCertificate />
                </div>
                <h3>Belum Ada Sertifikat</h3>
                <p>Selesaikan kursus Anda untuk mendapatkan sertifikat!</p>
              </div>
            ) : (
              enrolledCourses
                .filter(course => course.certificate && course.status === 'completed')
                .map(course => (
                  <div key={course.id} className="certificate-card">
                    <div className="certificate-preview">
                      <FaCertificate className="certificate-icon" />
                      <h4>{course.title}</h4>
                      <p>Selesai pada: {new Date(course.enrolledAt).toLocaleDateString('id-ID')}</p>
                    </div>
                    <button 
                      className="btn-download"
                      onClick={() => handleDownloadCertificate(course)}
                    >
                      <FaDownload /> Download Sertifikat
                    </button>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {showQuiz && currentQuiz && (
        <div className="quiz-modal-overlay">
          <div className="quiz-modal">
            <div className="quiz-header">
              <h3>Quiz: {currentQuiz.lessonTitle}</h3>
              <div className="quiz-info">
                <span><FaClock /> {currentQuiz.duration} menit</span>
                <span><FaQuestionCircle /> {currentQuiz.questions.length} pertanyaan</span>
              </div>
              <button 
                className="close-btn"
                onClick={() => {
                  setShowQuiz(false);
                  setCurrentQuiz(null);
                }}
              >
                ✕
              </button>
            </div>

            <div className="quiz-content">
              <QuizComponent 
                quiz={currentQuiz} 
                onSubmit={handleQuizSubmit}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Quiz Component
const QuizComponent = ({ quiz, onSubmit }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(quiz.duration * 60); // Convert to seconds
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    const newAnswers = [...answers];
    const existingAnswerIndex = newAnswers.findIndex(a => a.questionId === questionId);
    
    if (existingAnswerIndex >= 0) {
      newAnswers[existingAnswerIndex] = {
        questionId,
        answerIndex,
        isCorrect: quiz.questions.find(q => q.id === questionId).correctAnswer === answerIndex
      };
    } else {
      newAnswers.push({
        questionId,
        answerIndex,
        isCorrect: quiz.questions.find(q => q.id === questionId).correctAnswer === answerIndex
      });
    }
    
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    if (answers.length === quiz.questions.length) {
      setIsSubmitted(true);
      onSubmit(answers);
    } else {
      alert('Silakan jawab semua pertanyaan terlebih dahulu!');
    }
  };

  const question = quiz.questions[currentQuestion];
  const selectedAnswer = answers.find(a => a.questionId === question.id)?.answerIndex;

  return (
    <div className="quiz-container">
      <div className="quiz-progress">
        <div className="progress-info">
          <span>Pertanyaan {currentQuestion + 1} dari {quiz.questions.length}</span>
          <span className="timer">
            <FaClock /> {formatTime(timeLeft)}
          </span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="question-card">
        <h4>{question.question}</h4>
        <div className="options">
          {question.options.map((option, index) => (
            <label key={index} className="option-label">
              <input
                type="radio"
                name={`question-${question.id}`}
                value={index}
                checked={selectedAnswer === index}
                onChange={() => handleAnswerSelect(question.id, index)}
                disabled={isSubmitted}
              />
              <div className="option-content">
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      <div className="quiz-actions">
        <button 
          className="btn-prev"
          onClick={handlePrevious}
          disabled={currentQuestion === 0 || isSubmitted}
        >
          ← Sebelumnya
        </button>
        
        {currentQuestion < quiz.questions.length - 1 ? (
          <button 
            className="btn-next"
            onClick={handleNext}
            disabled={!selectedAnswer || isSubmitted}
          >
            Selanjutnya →
          </button>
        ) : (
          <button 
            className="btn-submit"
            onClick={handleSubmit}
            disabled={!selectedAnswer || isSubmitted}
          >
            <FaCheckCircle /> Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
