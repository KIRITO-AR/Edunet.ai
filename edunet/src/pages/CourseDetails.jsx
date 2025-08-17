import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { coursesAPI } from '../services/api';
import { 
  ArrowLeft, 
  Clock, 
  Users, 
  Star, 
  DollarSign, 
  Play, 
  CheckCircle, 
  Award,
  User,
  BookOpen,
  Target,
  Loader,
  Calendar,
  Globe,
  TrendingUp,
  Shield
} from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const response = await coursesAPI.getCourse(id);
      setCourse(response.data);
    } catch (err) {
      setError('Failed to fetch course details');
      console.error('Error fetching course:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <Loader size={48} className="loading-spinner" />
        <p>Loading course details...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="course-not-found">
        <h2>Course not found</h2>
        <p>{error}</p>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    );
  }

  // Check if user is enrolled in this course
  const enrolledCourses = user.enrolledCourses || [];
  const enrolledCourse = enrolledCourses.find(enrollment => enrollment.courseId === id);
  const isEnrolled = !!enrolledCourse;

  const handleEnrollment = async () => {
    if (!isEnrolled) {
      try {
        await coursesAPI.enrollCourse(id, user.token);
        alert('Successfully enrolled in course!');
        // Refresh the page or update enrollment status
        window.location.reload();
      } catch (err) {
        alert('Failed to enroll in course. Please try again.');
        console.error('Enrollment error:', err);
      }
    }
  };

  const formatStudentsEnrolled = (studentsStr) => {
    if (!studentsStr) return '0';
    return studentsStr;
  };

  const renderOverview = () => (
    <div className="course-overview">
      <div className="course-highlights">
        <div className="highlight-item">
          <Clock size={20} />
          <div>
            <span className="highlight-label">Duration</span>
            <span className="highlight-value">{course.duration} hours</span>
          </div>
        </div>
        <div className="highlight-item">
          <Target size={20} />
          <div>
            <span className="highlight-label">Difficulty</span>
            <span className="highlight-value">{course.course_difficulty}</span>
          </div>
        </div>
        <div className="highlight-item">
          <BookOpen size={20} />
          <div>
            <span className="highlight-label">Certificate</span>
            <span className="highlight-value">{course.course_Certificate_type}</span>
          </div>
        </div>
        <div className="highlight-item">
          <Users size={20} />
          <div>
            <span className="highlight-label">Students</span>
            <span className="highlight-value">{formatStudentsEnrolled(course.course_students_enrolled)}</span>
          </div>
        </div>
      </div>

      <div className="course-description-full">
        <h3>About This Course</h3>
        <p>{course.description}</p>
      </div>

      {course.learningObjectives && course.learningObjectives.length > 0 && (
        <div className="learning-objectives-section">
          <h3>What You'll Learn</h3>
          <div className="objectives-grid">
            {course.learningObjectives.map((objective, index) => (
              <div key={index} className="objective-item">
                <CheckCircle size={16} className="objective-icon" />
                <span>{objective}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {course.requirements && course.requirements.length > 0 && (
        <div className="requirements-section">
          <h3>Requirements</h3>
          <ul className="requirements-list">
            {course.requirements.map((requirement, index) => (
              <li key={index}>{requirement}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const renderSyllabus = () => (
    <div className="syllabus-section">
      <h3>Course Content</h3>
      <div className="syllabus-list">
        {course.syllabus && course.syllabus.map((item, index) => (
          <div key={index} className="syllabus-item">
            <div className="lesson-number">{index + 1}</div>
            <div className="lesson-content">
              <div className="lesson-info">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
                <span className="lesson-duration">
                  <Clock size={14} />
                  {item.duration} hours
                </span>
              </div>
              {isEnrolled && (
                <div className="lesson-status">
                  {(enrolledCourse.progress / 100) * course.syllabus.length > index ? (
                    <CheckCircle size={16} className="completed" />
                  ) : (
                    <div className="pending-circle"></div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderInstructor = () => (
    <div className="instructor-section">
      <h3>About the Organization</h3>
      <div className="instructor-card">
        <div className="instructor-avatar">
          <BookOpen size={48} />
        </div>
        <div className="instructor-info">
          <h4>{course.course_organization}</h4>
          <p>Leading educational institution offering high-quality courses in various fields. Committed to providing excellent learning experiences and helping students achieve their educational goals.</p>
          <div className="instructor-stats">
            <div className="stat">
              <TrendingUp size={16} />
              <span>High-quality content</span>
            </div>
            <div className="stat">
              <Shield size={16} />
              <span>Trusted institution</span>
            </div>
            <div className="stat">
              <Globe size={16} />
              <span>Global reach</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReviews = () => (
    <div className="reviews-section">
      <h3>Student Reviews</h3>
      <div className="rating-summary">
        <div className="rating-display">
          <div className="rating-number">{course.course_rating}</div>
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                size={20} 
                className={star <= course.course_rating ? 'filled' : 'empty'} 
              />
            ))}
          </div>
          <div className="rating-text">
            Based on {formatStudentsEnrolled(course.course_students_enrolled)} student ratings
          </div>
        </div>
      </div>
      <div className="review-placeholder">
        <p>Be the first to review this course after completion!</p>
      </div>
    </div>
  );

  return (
    <div className="course-details-container">
      {/* Header */}
      <header className="course-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>
        
        <div className="header-content">
          <div className="course-image-large">
            <img src={course.image} alt={course.course_title} />
            {isEnrolled && (
              <div className="enrollment-status">
                {enrolledCourse.status === 'completed' ? (
                  <div className="status completed">
                    <CheckCircle size={24} />
                    Completed
                  </div>
                ) : (
                  <div className="status in-progress">
                    <Play size={24} />
                    In Progress
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="course-info">
            <div className="course-category">{course.course_Certificate_type}</div>
            <h1>{course.course_title}</h1>
            <p className="course-description">{course.description}</p>
            
            <div className="course-meta">
              <div className="meta-item">
                <User size={20} />
                <span>Organization: {course.course_organization}</span>
              </div>
              <div className="meta-item">
                <Clock size={20} />
                <span>Duration: {course.duration} hours</span>
              </div>
              <div className="meta-item">
                <Target size={20} />
                <span>Difficulty: {course.course_difficulty}</span>
              </div>
              <div className="meta-item">
                <Star size={20} />
                <span>{course.course_rating} ({course.course_students_enrolled} students)</span>
              </div>
            </div>

            {isEnrolled && (
              <div className="progress-section">
                <h3>Your Progress</h3>
                <div className="progress-bar-large">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${enrolledCourse.progress}%` }}
                  ></div>
                </div>
                <div className="progress-info">
                  <span>{enrolledCourse.progress}% Complete</span>
                  <span>Enrolled: {new Date(enrolledCourse.enrolledAt).toLocaleDateString()}</span>
                </div>
                {enrolledCourse.status === 'completed' && (
                  <div className="completion-certificate">
                    <Award size={24} />
                    <span>Certificate of Completion Earned!</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="course-content">
        <div className="content-grid">
          {/* Left Column - Course Details */}
          <div className="course-details">
            {/* Navigation Tabs */}
            <div className="course-tabs">
              <button 
                className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </button>
              <button 
                className={`tab-btn ${activeTab === 'syllabus' ? 'active' : ''}`}
                onClick={() => setActiveTab('syllabus')}
              >
                Syllabus
              </button>
              <button 
                className={`tab-btn ${activeTab === 'instructor' ? 'active' : ''}`}
                onClick={() => setActiveTab('instructor')}
              >
                Organization
              </button>
              <button 
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews
              </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'syllabus' && renderSyllabus()}
              {activeTab === 'instructor' && renderInstructor()}
              {activeTab === 'reviews' && renderReviews()}
            </div>
          </div>

          {/* Right Column - Enrollment Card */}
          <div className="enrollment-sidebar">
            <div className="enrollment-card">
              <div className="price-section">
                <div className="price">
                  <DollarSign size={24} />
                  <span className="amount">${course.price}</span>
                </div>
                <div className="price-note">One-time payment</div>
              </div>

              {isEnrolled ? (
                <div className="enrolled-status">
                  <CheckCircle size={24} className="enrolled-icon" />
                  <h3>You're Enrolled!</h3>
                  <p>Continue learning at your own pace</p>
                  
                  {enrolledCourse.status !== 'completed' && (
                    <button className="continue-btn">
                      <Play size={20} />
                      Continue Learning
                    </button>
                  )}
                </div>
              ) : (
                <div className="enrollment-options">
                  <button className="enroll-btn primary" onClick={handleEnrollment}>
                    <BookOpen size={20} />
                    Enroll Now
                  </button>
                  <p className="enrollment-note">
                    30-day money-back guarantee
                  </p>
                </div>
              )}

              <div className="course-includes">
                <h4>This course includes:</h4>
                <ul>
                  {course.includes && course.includes.map((item, index) => (
                    <li key={index}>
                      <BookOpen size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="course-stats">
                <div className="stat">
                  <Users size={16} />
                  <span>{course.course_students_enrolled} students enrolled</span>
                </div>
                <div className="stat">
                  <Star size={16} />
                  <span>{course.course_rating} average rating</span>
                </div>
                <div className="stat">
                  <Clock size={16} />
                  <span>{course.duration} hours of content</span>
                </div>
                <div className="stat">
                  <Calendar size={16} />
                  <span>Lifetime access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
