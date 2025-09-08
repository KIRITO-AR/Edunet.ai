import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import { coursesAPI, adminAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import CourseManagement from '../components/CourseManagement';
import AdminQueryManagement from '../components/AdminQueryManagement';
import Blog from './Blog';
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
  TrendingUp,
  Loader,
  Settings,
  FileText,
  MessageCircle
} from 'lucide-react';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [courseStats, setCourseStats] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    try {
      if (!user || !user.token) {
        throw new Error('No authentication token found');
      }

      setLoading(true);
      setError(null);

      const [coursesResponse, statsResponse, studentsResponse] = await Promise.all([
        coursesAPI.getCourses(user.token),
        coursesAPI.getCourseStats(user.token),
        adminAPI.getUsers({ role: 'student' }, user.token)
      ]);

      setCourses(coursesResponse.data);
      setCourseStats(statsResponse.data);
      setStudents(studentsResponse.data);
    } catch (err) {
      const errorMessage = err.message === 'No authentication token found'
        ? 'Please log in again to continue'
        : 'Failed to fetch dashboard data';
      
      setError(errorMessage);
      console.error('Error fetching dashboard data:', err);
      
      if (err.message.includes('token') || err.message.includes('unauthorized')) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  }, [user, logout, navigate]);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      if (!mounted) return;
      try {
        await fetchDashboardData();
      } catch (error) {
        if (mounted) {
          console.error('Error in useEffect:', error);
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, [fetchDashboardData]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Calculate statistics
  const totalStudents = students.length;
  const totalCourses = courses.length;
  const totalEnrollments = students.reduce((sum, student) => sum + (student.enrolledCourses?.length || 0), 0);
  const totalRevenue = students.reduce((sum, student) => sum + (student.totalSpent || 0), 0);

  // Filter students based on search
  const filteredStudents = students.filter(student =>
    student.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.location?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading-container">
        <Loader size={48} className="loading-spinner" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h3>Error</h3>
        <p>{error}</p>
        <button onClick={fetchDashboardData}>Try Again</button>
      </div>
    );
  }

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
        {courseStats && (
          <>
            <div className="chart-card">
              <h3>Courses by Difficulty</h3>
              <div className="difficulty-stats">
                {courseStats.difficultyStats.map(({ _id, count }) => (
                  <div key={_id} className="difficulty-item">
                    <span className="difficulty">{_id}</span>
                    <div className="difficulty-bar">
                      <div 
                        className="difficulty-fill" 
                        style={{ width: `${(count / totalCourses) * 100}%` }}
                      ></div>
                    </div>
                    <span className="count">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="chart-card">
              <h3>Courses by Certificate Type</h3>
              <div className="certificate-stats">
                {courseStats.certificateTypeStats.map(({ _id, count }) => (
                  <div key={_id} className="certificate-item">
                    <span className="certificate-type">{_id}</span>
                    <div className="certificate-bar">
                      <div 
                        className="certificate-fill" 
                        style={{ width: `${(count / totalCourses) * 100}%` }}
                      ></div>
                    </div>
                    <span className="count">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="chart-card">
              <h3>Top Organizations</h3>
              <div className="organization-stats">
                {courseStats.topOrganizations.map(({ _id, count }) => (
                  <div key={_id} className="organization-item">
                    <MapPin size={16} />
                    <span className="organization">{_id}</span>
                    <span className="count">{count} courses</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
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
              <tr key={student._id}>
                <td>{student.studentId || 'N/A'}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <div className="location">
                    <MapPin size={14} />
                    {student.location || 'N/A'}
                  </div>
                </td>
                <td>{student.enrolledCourses?.length || 0}</td>
                <td>${student.totalSpent || 0}</td>
                <td>{new Date(student.createdAt).toLocaleDateString()}</td>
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
          const enrolledStudents = students.filter(student => 
            student.enrolledCourses?.some(enrollment => enrollment.courseId === course._id)
          );
          const revenue = enrolledStudents.length * course.price;
          
          return (
            <div key={course._id} className="course-analytics-card">
              <div className="course-header">
                <h4>{course.course_title}</h4>
                <span className="course-level">{course.course_difficulty}</span>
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
                  <span>{course.course_rating} rating</span>
                </div>
              </div>

              <div className="enrolled-students">
                <h5>Recent Enrollments:</h5>
                {enrolledStudents.slice(0, 3).map(student => (
                  <div key={student._id} className="student-item">
                    <span>{student.name}</span>
                    <span className="location">{student.location || 'N/A'}</span>
                    <span className="progress">
                      {student.enrolledCourses?.find(e => e.courseId === course._id)?.progress || 0}%
                    </span>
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
        <button 
          className={`nav-tab ${activeTab === 'manage-courses' ? 'active' : ''}`}
          onClick={() => setActiveTab('manage-courses')}
        >
          <Settings size={20} />
          Manage My Courses
        </button>
        <button 
          className={`nav-tab ${activeTab === 'queries' ? 'active' : ''}`}
          onClick={() => setActiveTab('queries')}
        >
          <MessageCircle size={20} />
          Query Management
        </button>
        <button 
          className={`nav-tab ${activeTab === 'blog' ? 'active' : ''}`}
          onClick={() => setActiveTab('blog')}
        >
          <FileText size={20} />
          FAQ & Help
        </button>
      </nav>

      {/* Main Content */}
      <main className="admin-content">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'students' && renderStudents()}
        {activeTab === 'courses' && renderCourses()}
        {activeTab === 'manage-courses' && <CourseManagement />}
        {activeTab === 'queries' && <AdminQueryManagement />}
        {activeTab === 'blog' && (
          <div className="blog-section">
            <Blog />
          </div>
        )}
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
                <strong>Student ID:</strong> {selectedStudent.studentId || 'N/A'}
              </div>
              <div className="detail-row">
                <strong>Email:</strong> {selectedStudent.email}
              </div>
              <div className="detail-row">
                <strong>Phone:</strong> {selectedStudent.phone || 'N/A'}
              </div>
              <div className="detail-row">
                <strong>Location:</strong> {selectedStudent.location || 'N/A'}
              </div>
              <div className="detail-row">
                <strong>Join Date:</strong> {new Date(selectedStudent.createdAt).toLocaleDateString()}
              </div>
              <div className="detail-row">
                <strong>Total Spent:</strong> ${selectedStudent.totalSpent || 0}
              </div>
              <div className="detail-row">
                <strong>Status:</strong> {selectedStudent.status || 'Active'}
              </div>
              
              <h4>Enrolled Courses:</h4>
              <div className="enrolled-courses-list">
                {selectedStudent.enrolledCourses?.map(enrollment => {
                  const course = courses.find(c => c._id === enrollment.courseId);
                  return course ? (
                    <div key={enrollment.courseId} className="course-item">
                      {course.course_title} - ${course.price} ({enrollment.progress}% complete)
                    </div>
                  ) : null;
                }) || <p>No enrolled courses</p>}
              </div>
              
              {selectedStudent.completedCourses?.length > 0 && (
                <>
                  <h4>Completed Courses:</h4>
                  <div className="completed-courses-list">
                    {selectedStudent.completedCourses.map(completed => {
                      const course = courses.find(c => c._id === completed.courseId);
                      return course ? (
                        <div key={completed.courseId} className="course-item completed">
                          <Award size={16} />
                          {course.course_title}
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
