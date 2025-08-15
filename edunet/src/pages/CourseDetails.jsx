import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { courses, getStudentCourses } from '../data/mockData';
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
  Target
} from 'lucide-react';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const course = courses.find(c => c.id === parseInt(id));
  const enrolledCourses = getStudentCourses(user.id);
  const enrolledCourse = enrolledCourses.find(c => c.id === parseInt(id));

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course not found</h2>
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    );
  }

  const isEnrolled = !!enrolledCourse;

  const handleEnrollment = () => {
    if (!isEnrolled) {
      alert(`Enrollment request sent for ${course.title}. In a real application, this would process the payment and enrollment.`);
    }
  };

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
            <img src={course.image} alt={course.title} />
            {isEnrolled && (
              <div className="enrollment-status">
                {enrolledCourse.status === 'Completed' ? (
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
            <div className="course-category">{course.category}</div>
            <h1>{course.title}</h1>
            <p className="course-description">{course.description}</p>
            
            <div className="course-meta">
              <div className="meta-item">
                <User size={20} />
                <span>Instructor: {course.instructor}</span>
              </div>
              <div className="meta-item">
                <Clock size={20} />
                <span>Duration: {course.duration}</span>
              </div>
              <div className="meta-item">
                <Target size={20} />
                <span>Level: {course.level}</span>
              </div>
              <div className="meta-item">
                <Star size={20} />
                <span>{course.rating} ({course.totalStudents} students)</span>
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
                  <span>Enrolled: {new Date(enrolledCourse.enrollmentDate).toLocaleDateString()}</span>
                </div>
                {enrolledCourse.status === 'Completed' && (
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
            <section className="syllabus-section">
              <h2>Course Syllabus</h2>
              <div className="syllabus-list">
                {course.syllabus.map((item, index) => (
                  <div key={index} className="syllabus-item">
                    <div className="lesson-number">{index + 1}</div>
                    <div className="lesson-content">
                      <h3>{item}</h3>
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
            </section>

            <section className="instructor-section">
              <h2>About the Instructor</h2>
              <div className="instructor-card">
                <div className="instructor-avatar">
                  <User size={48} />
                </div>
                <div className="instructor-info">
                  <h3>{course.instructor}</h3>
                  <p>Experienced educator with expertise in {course.category.toLowerCase()}. Passionate about teaching and helping students achieve their learning goals.</p>
                </div>
              </div>
            </section>

            <section className="what-you-learn">
              <h2>What You'll Learn</h2>
              <ul className="learning-objectives">
                <li>Master the fundamentals and advanced concepts</li>
                <li>Build real-world projects and applications</li>
                <li>Develop practical skills for your career</li>
                <li>Get hands-on experience with industry tools</li>
                <li>Join a community of learners and professionals</li>
              </ul>
            </section>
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
                  
                  {enrolledCourse.status !== 'Completed' && (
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
                  <li>
                    <Clock size={16} />
                    {course.duration} of content
                  </li>
                  <li>
                    <BookOpen size={16} />
                    Downloadable resources
                  </li>
                  <li>
                    <Award size={16} />
                    Certificate of completion
                  </li>
                  <li>
                    <Users size={16} />
                    Community access
                  </li>
                </ul>
              </div>

              <div className="course-stats">
                <div className="stat">
                  <Users size={16} />
                  <span>{course.totalStudents} students enrolled</span>
                </div>
                <div className="stat">
                  <Star size={16} />
                  <span>{course.rating} average rating</span>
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
