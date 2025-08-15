import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  students, 
  courses, 
  enrollments, 
  getEnrolledStudents, 
  getStudentsByLocation,
  getCoursesByCategory 
} from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  Users, 
  BookOpen, 
  BarChart3, 
  MapPin, 
  DollarSign,
  Search,
  Filter,
  Eye,
  UserCheck,
  Award,
  Calendar,
  TrendingUp
} from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Calculate statistics
  const totalStudents = students.length;
  const totalCourses = courses.length;
  const totalEnrollments = enrollments.length;
  const totalRevenue = students.reduce((sum, student) => sum + student.totalSpent, 0);
  const locationStats = getStudentsByLocation();
  const categoryStats = getCoursesByCategory();

  // Popular courses (by enrollment count)
  const courseEnrollmentCounts = {};
  enrollments.forEach(enrollment => {
    courseEnrollmentCounts[enrollment.courseId] = (courseEnrollmentCounts[enrollment.courseId] || 0) + 1;
  });

  const popularCourses = courses
    .map(course => ({
      ...course,
      enrollmentCount: courseEnrollmentCounts[course.id] || 0
    }))
    .sort((a, b) => b.enrollmentCount - a.enrollmentCount)
    .slice(0, 5);

  // Filter students based on search
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderOverview = () => (
    <div className="overview-content">
      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon students">
            <Users size={32} />
          </div>
          <div className="stat-info">
            <h3>{totalStudents}</h3>
            <p>Total Students</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon courses">
            <BookOpen size={32} />
          </div>
          <div className="stat-info">
            <h3>{totalCourses}</h3>
            <p>Active Courses</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon enrollments">
            <UserCheck size={32} />
          </div>
          <div className="stat-info">
            <h3>{totalEnrollments}</h3>
            <p>Total Enrollments</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon revenue">
            <DollarSign size={32} />
          </div>
          <div className="stat-info">
            <h3>${totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>Students by Location</h3>
          <div className="location-stats">
            {Object.entries(locationStats).map(([country, count]) => (
              <div key={country} className="location-item">
                <MapPin size={16} />
                <span className="country">{country}</span>
                <span className="count">{count} students</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Popular Courses</h3>
          <div className="popular-courses">
            {popularCourses.map((course, index) => (
              <div key={course.id} className="popular-course-item">
                <div className="rank">#{index + 1}</div>
                <div className="course-info">
                  <h4>{course.title}</h4>
                  <p>{course.enrollmentCount} enrollments</p>
                </div>
                <div className="revenue">${course.price * course.enrollmentCount}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Courses by Category</h3>
          <div className="category-stats">
            {Object.entries(categoryStats).map(([category, count]) => (
              <div key={category} className="category-item">
                <span className="category">{category}</span>
                <div className="category-bar">
                  <div 
                    className="category-fill" 
                    style={{ width: `${(count / totalCourses) * 100}%` }}
                  ></div>
                </div>
                <span className="count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudents = () => (
    <div className="students-content">
      <div className="students-header">
        <h3>Student Management</h3>
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="students-table">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Location</th>
              <th>Enrolled Courses</th>
              <th>Total Spent</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id}>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <div className="location">
                    <MapPin size={14} />
                    {student.location}
                  </div>
                </td>
                <td>{student.enrolledCourses.length}</td>
                <td>${student.totalSpent}</td>
                <td>{new Date(student.dateJoined).toLocaleDateString()}</td>
                <td>
                  <button 
                    className="view-btn"
                    onClick={() => setSelectedStudent(student)}
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div className="courses-content">
      <h3>Course Analytics</h3>
      <div className="courses-analytics">
        {courses.map(course => {
          const enrolledStudents = getEnrolledStudents(course.id);
          const revenue = enrolledStudents.length * course.price;
          
          return (
            <div key={course.id} className="course-analytics-card">
              <div className="course-header">
                <h4>{course.title}</h4>
                <span className="course-level">{course.level}</span>
              </div>
              
              <div className="course-stats">
                <div className="stat">
                  <Users size={16} />
                  <span>{enrolledStudents.length} students</span>
                </div>
                <div className="stat">
                  <DollarSign size={16} />
                  <span>${revenue} revenue</span>
                </div>
                <div className="stat">
                  <Award size={16} />
                  <span>{course.rating} rating</span>
                </div>
              </div>

              <div className="enrolled-students">
                <h5>Recent Enrollments:</h5>
                {enrolledStudents.slice(0, 3).map(student => (
                  <div key={student.id} className="student-item">
                    <span>{student.name}</span>
                    <span className="location">{student.location}</span>
                    <span className="progress">{student.progress}%</span>
                  </div>
                ))}
                {enrolledStudents.length > 3 && (
                  <p className="more-students">+{enrolledStudents.length - 3} more students</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="header-left">
          <div className="logo">
            <BookOpen size={32} />
            <h1>EduNet.ai Admin</h1>
          </div>
        </div>
        <div className="header-right">
          <div className="user-info">
            <UserCheck size={24} />
            <span>{user.name}</span>
            <span className="user-role">Administrator</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="admin-nav">
        <button 
          className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <BarChart3 size={20} />
          Overview
        </button>
        <button 
          className={`nav-tab ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          <Users size={20} />
          Students
        </button>
        <button 
          className={`nav-tab ${activeTab === 'courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('courses')}
        >
          <BookOpen size={20} />
          Courses
        </button>
      </nav>

      {/* Main Content */}
      <main className="admin-content">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'students' && renderStudents()}
        {activeTab === 'courses' && renderCourses()}
      </main>

      {/* Student Details Modal */}
      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Student Details</h3>
              <button onClick={() => setSelectedStudent(null)}>×</button>
            </div>
            
            <div className="student-details">
              <div className="detail-row">
                <strong>Name:</strong> {selectedStudent.name}
              </div>
              <div className="detail-row">
                <strong>Student ID:</strong> {selectedStudent.studentId}
              </div>
              <div className="detail-row">
                <strong>Email:</strong> {selectedStudent.email}
              </div>
              <div className="detail-row">
                <strong>Phone:</strong> {selectedStudent.phone}
              </div>
              <div className="detail-row">
                <strong>Location:</strong> {selectedStudent.location}
              </div>
              <div className="detail-row">
                <strong>Join Date:</strong> {new Date(selectedStudent.dateJoined).toLocaleDateString()}
              </div>
              <div className="detail-row">
                <strong>Total Spent:</strong> ${selectedStudent.totalSpent}
              </div>
              <div className="detail-row">
                <strong>Status:</strong> {selectedStudent.status}
              </div>
              
              <h4>Enrolled Courses:</h4>
              <div className="enrolled-courses-list">
                {selectedStudent.enrolledCourses.map(courseId => {
                  const course = courses.find(c => c.id === courseId);
                  return course ? (
                    <div key={courseId} className="course-item">
                      {course.title} - ${course.price}
                    </div>
                  ) : null;
                })}
              </div>
              
              {selectedStudent.completedCourses.length > 0 && (
                <>
                  <h4>Completed Courses:</h4>
                  <div className="completed-courses-list">
                    {selectedStudent.completedCourses.map(courseId => {
                      const course = courses.find(c => c.id === courseId);
                      return course ? (
                        <div key={courseId} className="course-item completed">
                          <Award size={16} />
                          {course.title}
                        </div>
                      ) : null;
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
