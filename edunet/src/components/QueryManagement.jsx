import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { queryAPI, coursesAPI } from '../services/api';
import { 
  MessageCircle, 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Send,
  Eye,
  Reply,
  X
} from 'lucide-react';

const QueryManagement = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('new');
  const [queries, setQueries] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  // Form states
  const [newQuery, setNewQuery] = useState({
    course: '',
    subject: '',
    description: ''
  });
  
  const [filters, setFilters] = useState({
    status: 'all',
    search: ''
  });
  
  const [selectedQuery, setSelectedQuery] = useState(null);

  // Fetch student queries
  const fetchMyQueries = async () => {
    try {
      setLoading(true);
      const response = await queryAPI.getMyQueries();
      setQueries(response.data);
    } catch (err) {
      setError('Failed to fetch queries');
      console.error('Error fetching queries:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch courses for dropdown
  const fetchCourses = async () => {
    try {
      const response = await coursesAPI.getCourses();
      setCourses(response.data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    }
  };

  useEffect(() => {
    fetchMyQueries();
    fetchCourses();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewQuery(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmitQuery = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const queryData = { ...newQuery };
      // Remove empty course field
      if (!queryData.course) delete queryData.course;
      
      await queryAPI.createQuery(queryData);
      setSuccess('Query submitted successfully!');
      setNewQuery({ course: '', subject: '', description: '' });
      fetchMyQueries(); // Refresh queries list
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to submit query: ' + err.message);
      console.error('Error submitting query:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} className="text-yellow-500" />;
      case 'responded':
        return <Reply size={16} className="text-blue-500" />;
      case 'resolved':
        return <CheckCircle size={16} className="text-green-500" />;
      default:
        return <AlertCircle size={16} className="text-gray-500" />;
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'responded':
        return 'status-responded';
      case 'resolved':
        return 'status-resolved';
      default:
        return 'status-default';
    }
  };

  const filteredQueries = queries.filter(query => {
    if (filters.status !== 'all' && query.status !== filters.status) {
      return false;
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        query.subject.toLowerCase().includes(searchLower) ||
        query.description.toLowerCase().includes(searchLower) ||
        (query.courseTitle && query.courseTitle.toLowerCase().includes(searchLower))
      );
    }
    
    return true;
  });

  return (
    <div className="query-management">
      <div className="query-header">
        <h2>
          <MessageCircle size={24} className="header-icon" />
          Query Management
        </h2>
        <p>Submit queries and track their status</p>
      </div>

      {error && (
        <div className="alert alert-error">
          <AlertCircle size={16} />
          {error}
          <button onClick={() => setError(null)} className="alert-close">
            <X size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          <CheckCircle size={16} />
          {success}
          <button onClick={() => setSuccess(null)} className="alert-close">
            <X size={16} />
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="query-tabs">
        <button 
          className={`tab ${activeTab === 'new' ? 'active' : ''}`}
          onClick={() => setActiveTab('new')}
        >
          <Plus size={16} />
          New Query
        </button>
        <button 
          className={`tab ${activeTab === 'my-queries' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-queries')}
        >
          <MessageCircle size={16} />
          My Queries
        </button>
      </div>

      {/* Tab Content */}
      <div className="query-content">
        {activeTab === 'new' && (
          <div className="new-query-form">
            <h3>Submit a New Query</h3>
            <form onSubmit={handleSubmitQuery}>
              <div className="form-group">
                <label htmlFor="course">Related Course (Optional)</label>
                <select
                  id="course"
                  name="course"
                  value={newQuery.course}
                  onChange={handleInputChange}
                >
                  <option value="">Select a course (optional)</option>
                  {courses.map(course => (
                    <option key={course._id} value={course._id}>
                      {course.course_title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={newQuery.subject}
                  onChange={handleInputChange}
                  required
                  placeholder="Brief subject of your query"
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={newQuery.description}
                  onChange={handleInputChange}
                  required
                  placeholder="Please provide detailed information about your query"
                  rows={5}
                />
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Submit Query
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {activeTab === 'my-queries' && (
          <div className="my-queries">
            <div className="queries-header">
              <h3>My Queries</h3>
              
              <div className="queries-filters">
                <div className="search-box">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search queries..."
                    value={filters.search}
                    onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  />
                </div>
                
                <div className="filter-group">
                  <Filter size={16} />
                  <select 
                    value={filters.status} 
                    onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="responded">Responded</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading queries...</p>
              </div>
            ) : filteredQueries.length === 0 ? (
              <div className="no-queries">
                <MessageCircle size={48} />
                <h4>No queries found</h4>
                <p>
                  {filters.status !== 'all' || filters.search 
                    ? 'Try adjusting your filters or search terms.' 
                    : 'You haven\'t submitted any queries yet.'}
                </p>
              </div>
            ) : (
              <div className="queries-list">
                {filteredQueries.map(query => (
                  <div key={query._id} className="query-card">
                    <div className="query-header">
                      <div className="query-status">
                        {getStatusIcon(query.status)}
                        <span className={getStatusClass(query.status)}>
                          {query.status.charAt(0).toUpperCase() + query.status.slice(1)}
                        </span>
                      </div>
                      <button 
                        className="view-btn"
                        onClick={() => setSelectedQuery(query)}
                      >
                        <Eye size={16} />
                        View Details
                      </button>
                    </div>
                    
                    <div className="query-content">
                      <h4>{query.subject}</h4>
                      <p>{query.description.substring(0, 100)}{query.description.length > 100 ? '...' : ''}</p>
                      
                      {query.courseTitle && (
                        <div className="query-course">
                          <strong>Course:</strong> {query.courseTitle}
                        </div>
                      )}
                      
                      <div className="query-meta">
                        <span>Submitted: {new Date(query.createdAt).toLocaleDateString()}</span>
                        {query.respondedAt && (
                          <span>Responded: {new Date(query.respondedAt).toLocaleDateString()}</span>
                        )}
                        {query.resolvedAt && (
                          <span>Resolved: {new Date(query.resolvedAt).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Query Detail Modal */}
      {selectedQuery && (
        <div className="modal-overlay" onClick={() => setSelectedQuery(null)}>
          <div className="modal-content query-detail-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Query Details</h3>
              <button onClick={() => setSelectedQuery(null)} className="close-btn">
                <X size={20} />
              </button>
            </div>
            
            <div className="query-detail">
              <div className="query-info">
                <div className="query-status-detail">
                  {getStatusIcon(selectedQuery.status)}
                  <span className={getStatusClass(selectedQuery.status)}>
                    {selectedQuery.status.charAt(0).toUpperCase() + selectedQuery.status.slice(1)}
                  </span>
                </div>
                
                <h4>{selectedQuery.subject}</h4>
                <p className="query-description">{selectedQuery.description}</p>
                
                {selectedQuery.courseTitle && (
                  <div className="query-course-detail">
                    <strong>Related Course:</strong> {selectedQuery.courseTitle}
                  </div>
                )}
                
                <div className="query-timestamps">
                  <p><strong>Submitted:</strong> {new Date(selectedQuery.createdAt).toLocaleString()}</p>
                  {selectedQuery.respondedAt && (
                    <p><strong>Responded:</strong> {new Date(selectedQuery.respondedAt).toLocaleString()} by {selectedQuery.respondedByName}</p>
                  )}
                  {selectedQuery.resolvedAt && (
                    <p><strong>Resolved:</strong> {new Date(selectedQuery.resolvedAt).toLocaleString()}</p>
                  )}
                </div>
              </div>
              
              {selectedQuery.response && (
                <div className="query-response">
                  <h5>Admin Response:</h5>
                  <div className="response-content">
                    <p>{selectedQuery.response}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QueryManagement;