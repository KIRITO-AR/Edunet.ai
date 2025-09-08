import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { coursesAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  User, 
  BookOpen, 
  Clock, 
  Star, 
  DollarSign, 
  Search, 
  Filter,
  Play,
  CheckCircle,
  Award,
  Loader,
  LayoutDashboard,
  GraduationCap,
  FileText,
  ArrowLeft,
  MessageCircle
} from 'lucide-react';
import Blog from './Blog';
import QueryManagement from '../components/QueryManagement';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedCertificateType, setSelectedCertificateType] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');

  // Fetch courses on component mount
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await coursesAPI.getCourses();
      setCourses(response.data);
    } catch (err) {
      setError('Failed to fetch courses');
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get student's enrolled courses (mock data for now)
  const enrolledCourses = user.enrolledCourses || [];
  const enrolledCourseIds = enrolledCourses.map(enrollment => enrollment.courseId);

  // Filter available courses (not enrolled)
  const availableCourses = courses.filter(course => !enrolledCourseIds.includes(course._id));

  // Filter courses based on search and filters
  const filteredCourses = availableCourses.filter(course => {
    const searchTermLower = searchTerm.toLowerCase().trim();
    const searchWords = searchTermLower.split(/\s+/).filter(word => word.length > 0);
    
    // If no search term, just check filters
    if (searchWords.length === 0) {
      const matchesDifficulty = selectedDifficulty === 'All' || course.course_difficulty === selectedDifficulty;
      const matchesCertificateType = selectedCertificateType === 'All' || course.course_Certificate_type === selectedCertificateType;
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      return matchesDifficulty && matchesCertificateType && matchesCategory;
    }

    // Check if all search words are found in any of the searchable fields
    const isMatchingSearch = searchWords.every(word => {
      const titleMatch = course.course_title.toLowerCase().includes(word);
      const orgMatch = course.course_organization.toLowerCase().includes(word);
      const descMatch = course.description.toLowerCase().includes(word);
      const difficultyMatch = course.course_difficulty.toLowerCase().includes(word);
      const categoryMatch = course.category?.toLowerCase().includes(word);
      const priceMatch = course.price.toString().includes(word);
      return titleMatch || orgMatch || descMatch || difficultyMatch || categoryMatch || priceMatch;
    });
    
    const matchesDifficulty = selectedDifficulty === 'All' || course.course_difficulty === selectedDifficulty;
    const matchesCertificateType = selectedCertificateType === 'All' || course.course_Certificate_type === selectedCertificateType;
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;

    return isMatchingSearch && matchesDifficulty && matchesCertificateType && matchesCategory;
  });

  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Mixed'];
  const certificateTypes = ['All', 'COURSE', 'SPECIALIZATION', 'PROFESSIONAL CERTIFICATE'];
  const categories = ['All', 'Hardware', 'Software', 'Web Development', 'Programming', 'Data Science', 'Design', 'Marketing', 'Business', 'Other'];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEnrollment = async (courseId) => {
    try {
      await coursesAPI.enrollCourse(courseId);
      alert('Successfully enrolled in course!');
      // Refresh courses to update enrollment status
      fetchCourses();
    } catch (err) {
      alert('Failed to enroll in course. Please try again.');
      console.error('Enrollment error:', err);
    }
  };

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Loader size={48} className="loading-spinner" />
        <p>Loading courses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h3>Error</h3>
        <p>{error}</p>
        <button onClick={fetchCourses}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <div className="logo">
            <BookOpen size={32} />
            <h1>EduNet.ai</h1>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <User size={24} />
            <span>{user.name}</span>
            <span className="user-id">({user.studentId || user.email})</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        {/* Welcome Section */}
        <section className="welcome-section">
          <h2>Welcome back, {user.name}!</h2>
          <p>Continue your learning journey with our comprehensive courses.</p>
        </section>

        {/* Enrolled Courses Section */}
        {enrolledCourses.length > 0 && (
          <section className="enrolled-courses-section">
            <h3>My Courses</h3>
            <div className="enrolled-courses-grid">
              {enrolledCourses.map(enrollment => {
                const course = courses.find(c => c._id === enrollment.courseId);
                if (!course) return null;
                
                return (
                  <div 
                    key={enrollment.courseId} 
                    className="enrolled-course-card"
                    onClick={() => handleCourseClick(enrollment.courseId)}
                  >
                    <div className="course-image">
                      <img src={course.image} alt={course.course_title} />
                      <div className="course-status">
                        {enrollment.status === 'completed' ? 
                          <CheckCircle size={20} className="completed" /> : 
                          <Play size={20} className="in-progress" />
                        }
                      </div>
                    </div>
                    <div className="course-info">
                      <h4>{course.course_title}</h4>
                      <p className="instructor">by {course.course_organization}</p>
                      <div className="progress-section">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${enrollment.progress}%` }}
                          ></div>
                        </div>
                        <span className="progress-text">{enrollment.progress}% Complete</span>
                      </div>
                      {enrollment.status === 'completed' && (
                        <div className="completion-badge">
                          <Award size={16} />
                          Completed
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Browse Courses Section */}
        <section className="browse-courses-section">
          <h3>Discover New Courses</h3>
          
          {/* Filters */}
          <div className="filters-section">
            <div className="search-box">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search by title, organization, difficulty, or price..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
                aria-label="Search courses"
              />
            </div>
            
            <div className="filter-group">
              <Filter size={20} />
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <select 
                value={selectedDifficulty} 
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                aria-label="Filter by difficulty"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>
              
              <select 
                value={selectedCertificateType} 
                onChange={(e) => setSelectedCertificateType(e.target.value)}
                aria-label="Filter by certificate type"
              >
                {certificateTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Course Grid */}
          <div className="courses-grid">
            {filteredCourses.map(course => (
              <div key={course._id} className="course-card">
                <div className="course-image">
                  <img src={course.image} alt={course.course_title} />
                  <div className="course-level">{course.course_difficulty}</div>
                </div>
                
                <div className="course-content">
                  <div className="course-category">{course.category || course.course_Certificate_type}</div>
                  <h4>{course.course_title}</h4>
                  <p className="course-description">{course.description}</p>
                  
                  <div className="course-meta">
                    <div className="instructor">
                      <User size={16} />
                      {course.course_organization}
                    </div>
                    <div className="duration">
                      <Clock size={16} />
                      {course.duration} hours
                    </div>
                    <div className="rating">
                      <Star size={16} />
                      {course.course_rating} ({course.course_students_enrolled} students)
                    </div>
                  </div>
                  
                  <div className="course-footer">
                    <div className="price">
                      <DollarSign size={20} />
                      ${course.price}
                    </div>
                    <button 
                      className="enroll-btn"
                      onClick={() => handleEnrollment(course._id)}
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="no-courses">
              <BookOpen size={48} />
              <h3>No courses found</h3>
              <p>Try adjusting your search criteria or filters.</p>
            </div>
          )}
        </section>
      </div>

      <nav className="dashboard-nav">
        <button 
          className={activeSection === 'overview' ? 'active' : ''} 
          onClick={() => setActiveSection('overview')}
        >
          <LayoutDashboard className="nav-icon" />
          Overview
        </button>
        <button 
          className={activeSection === 'courses' ? 'active' : ''} 
          onClick={() => setActiveSection('courses')}
        >
          <BookOpen className="nav-icon" />
          My Courses
        </button>
        <button 
          className={activeSection === 'enrolled' ? 'active' : ''} 
          onClick={() => setActiveSection('enrolled')}
        >
          <GraduationCap className="nav-icon" />
          Enrolled Courses
        </button>
        <button 
          className={activeSection === 'browse' ? 'active' : ''} 
          onClick={() => setActiveSection('browse')}
        >
          <Search className="nav-icon" />
          Browse Courses
        </button>
        <button 
          className={activeSection === 'blog' ? 'active' : ''} 
          onClick={() => setActiveSection('blog')}
        >
          <FileText className="nav-icon" />
          FAQ & Help
        </button>
        <button 
          className={activeSection === 'queries' ? 'active' : ''} 
          onClick={() => setActiveSection('queries')}
        >
          <MessageCircle className="nav-icon" />
          My Queries
        </button>
      </nav>

      {activeSection === 'blog' && (
        <div className="blog-section">
          <div className="blog-header">
            <button className="back-button" onClick={() => setActiveSection('overview')}>
              <ArrowLeft size={20} />
              Back to Dashboard
            </button>
            <h2>Frequently Asked Questions</h2>
            <p>Find answers to common questions about using EduNet.ai</p>
          </div>
          <Blog />
        </div>
      )}

      {activeSection === 'queries' && (
        <div className="queries-section">
          <div className="queries-header">
            <button className="back-button" onClick={() => setActiveSection('overview')}>
              <ArrowLeft size={20} />
              Back to Dashboard
            </button>
            <h2>Query Management</h2>
            <p>Submit and track your queries and get help from our support team</p>
          </div>
          <QueryManagement />
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
