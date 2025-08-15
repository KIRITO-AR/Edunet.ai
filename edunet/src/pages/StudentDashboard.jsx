import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { courses, getStudentCourses } from '../data/mockData';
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
  Award
} from 'lucide-react';

const StudentDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  // Get student's enrolled courses
  const enrolledCourses = getStudentCourses(user.id);
  const enrolledCourseIds = enrolledCourses.map(course => course.id);

  // Filter available courses (not enrolled)
  const availableCourses = courses.filter(course => !enrolledCourseIds.includes(course.id));

  // Filter courses based on search and filters
  const filteredCourses = availableCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const categories = ['All', ...new Set(courses.map(course => course.category))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleEnrollment = (courseId) => {
    // In a real app, this would make an API call
    alert(`Enrollment request sent for course ID: ${courseId}. In a real application, this would process the payment and enrollment.`);
  };

  const handleCourseClick = (courseId) => {
    navigate(`/course/${courseId}`);
  };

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
            <span className="user-id">({user.studentId})</span>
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
              {enrolledCourses.map(course => (
                <div 
                  key={course.id} 
                  className="enrolled-course-card"
                  onClick={() => handleCourseClick(course.id)}
                >
                  <div className="course-image">
                    <img src={course.image} alt={course.title} />
                    <div className="course-status">
                      {course.status === 'Completed' ? 
                        <CheckCircle size={20} className="completed" /> : 
                        <Play size={20} className="in-progress" />
                      }
                    </div>
                  </div>
                  <div className="course-info">
                    <h4>{course.title}</h4>
                    <p className="instructor">by {course.instructor}</p>
                    <div className="progress-section">
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{course.progress}% Complete</span>
                    </div>
                    {course.status === 'Completed' && (
                      <div className="completion-badge">
                        <Award size={16} />
                        Completed
                      </div>
                    )}
                  </div>
                </div>
              ))}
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
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-group">
              <Filter size={20} />
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <select 
                value={selectedLevel} 
                onChange={(e) => setSelectedLevel(e.target.value)}
              >
                {levels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Course Grid */}
          <div className="courses-grid">
            {filteredCourses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                  <div className="course-level">{course.level}</div>
                </div>
                
                <div className="course-content">
                  <div className="course-category">{course.category}</div>
                  <h4>{course.title}</h4>
                  <p className="course-description">{course.description}</p>
                  
                  <div className="course-meta">
                    <div className="instructor">
                      <User size={16} />
                      {course.instructor}
                    </div>
                    <div className="duration">
                      <Clock size={16} />
                      {course.duration}
                    </div>
                    <div className="rating">
                      <Star size={16} />
                      {course.rating} ({course.totalStudents} students)
                    </div>
                  </div>
                  
                  <div className="course-footer">
                    <div className="price">
                      <DollarSign size={20} />
                      ${course.price}
                    </div>
                    <button 
                      className="enroll-btn"
                      onClick={() => handleEnrollment(course.id)}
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
    </div>
  );
};

export default StudentDashboard;
