import React, { useState, useEffect } from 'react';
import { queryAPI } from '../services/api';
import { 
  MessageCircle, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Reply,
  Send,
  Eye,
  X,
  User,
  BookOpen
} from 'lucide-react';

const AdminQueryManagement = () => {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    search: ''
  });
  
  const [selectedQuery, setSelectedQuery] = useState(null);
  const [responseText, setResponseText] = useState('');

  // Fetch all queries
  const fetchQueries = async () => {
    try {
      setLoading(true);
      const response = await queryAPI.getQueries(filters);
      setQueries(response.data);
    } catch (err) {
      setError('Failed to fetch queries');
      console.error('Error fetching queries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueries();
  }, [filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handleUpdateQuery = async (queryId, updateData) => {
    try {
      setLoading(true);
      await queryAPI.updateQuery(queryId, updateData);
      setSuccess('Query updated successfully!');
      fetchQueries(); // Refresh queries list
      setSelectedQuery(null);
      setResponseText('');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to update query: ' + err.message);
      console.error('Error updating query:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = () => {
    if (!responseText.trim()) {
      setError('Response text is required');
      return;
    }
    
    handleUpdateQuery(selectedQuery._id, {
      response: responseText,
      status: 'responded'
    });
  };

  const handleResolve = () => {
    handleUpdateQuery(selectedQuery._id, {
      status: 'resolved'
    });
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

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high':
        return 'priority-high';
      case 'medium':
        return 'priority-medium';
      case 'low':
        return 'priority-low';
      default:
        return 'priority-medium';
    }
  };

  const filteredQueries = queries.filter(query => {
    if (filters.status !== 'all' && query.status !== filters.status) {
      return false;
    }
    
    if (filters.priority !== 'all' && query.priority !== filters.priority) {
      return false;
    }
    
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        query.subject.toLowerCase().includes(searchLower) ||
        query.description.toLowerCase().includes(searchLower) ||
        query.studentName.toLowerCase().includes(searchLower) ||
        (query.courseTitle && query.courseTitle.toLowerCase().includes(searchLower))
      );
    }
    
    return true;
  });

  return (
    <div className="admin-query-management">
      <div className="query-header">
        <h2>
          <MessageCircle size={24} className="header-icon" />
          Query Management
        </h2>
        <p>Manage and respond to student queries</p>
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

      {/* Filters */}
      <div className="queries-filters">
        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search queries..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <Filter size={16} />
          <select 
            value={filters.status} 
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="responded">Responded</option>
            <option value="resolved">Resolved</option>
          </select>
          
          <select 
            value={filters.priority} 
            onChange={(e) => handleFilterChange('priority', e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Queries List */}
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
            {filters.status !== 'all' || filters.priority !== 'all' || filters.search 
              ? 'Try adjusting your filters or search terms.' 
              : 'No queries have been submitted yet.'}
          </p>
        </div>
      ) : (
        <div className="queries-list">
          {filteredQueries.map(query => (
            <div key={query._id} className="query-card admin-query-card">
              <div className="query-header">
                <div className="query-meta-info">
                  <div className="query-status">
                    {getStatusIcon(query.status)}
                    <span className={getStatusClass(query.status)}>
                      {query.status.charAt(0).toUpperCase() + query.status.slice(1)}
                    </span>
                  </div>
                  <div className={`query-priority ${getPriorityClass(query.priority)}`}>
                    {query.priority.charAt(0).toUpperCase() + query.priority.slice(1)} Priority
                  </div>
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
                
                <div className="query-user-info">
                  <div className="user-info">
                    <User size={16} />
                    <span>{query.studentName}</span>
                    <span className="user-email">({query.studentEmail})</span>
                  </div>
                  
                  {query.courseTitle && (
                    <div className="course-info">
                      <BookOpen size={16} />
                      <span>{query.courseTitle}</span>
                    </div>
                  )}
                </div>
                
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

      {/* Query Detail Modal */}
      {selectedQuery && (
        <div className="modal-overlay" onClick={() => setSelectedQuery(null)}>
          <div className="modal-content query-detail-modal admin-modal" onClick={e => e.stopPropagation()}>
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
                  <span className={`query-priority ${getPriorityClass(selectedQuery.priority)}`}>
                    {selectedQuery.priority.charAt(0).toUpperCase() + selectedQuery.priority.slice(1)} Priority
                  </span>
                </div>
                
                <h4>{selectedQuery.subject}</h4>
                <p className="query-description">{selectedQuery.description}</p>
                
                <div className="query-user-info detail">
                  <div className="user-info">
                    <User size={16} />
                    <span>{selectedQuery.studentName}</span>
                    <span className="user-email">({selectedQuery.studentEmail})</span>
                  </div>
                  
                  {selectedQuery.courseTitle && (
                    <div className="course-info">
                      <BookOpen size={16} />
                      <span>{selectedQuery.courseTitle}</span>
                    </div>
                  )}
                </div>
                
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
              
              {selectedQuery.response ? (
                <div className="query-response">
                  <h5>Previous Response:</h5>
                  <div className="response-content">
                    <p>{selectedQuery.response}</p>
                  </div>
                </div>
              ) : null}
              
              {selectedQuery.status !== 'resolved' && (
                <div className="response-form">
                  <h5>{selectedQuery.response ? 'Update Response' : 'Respond to Query'}</h5>
                  <textarea
                    value={responseText}
                    onChange={(e) => setResponseText(e.target.value)}
                    placeholder="Enter your response to the student..."
                    rows={4}
                  />
                  
                  <div className="response-actions">
                    <button 
                      className="respond-btn"
                      onClick={handleRespond}
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <div className="spinner"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Response
                        </>
                      )}
                    </button>
                    
                    {selectedQuery.status === 'responded' && (
                      <button 
                        className="resolve-btn"
                        onClick={handleResolve}
                        disabled={loading}
                      >
                        <CheckCircle size={16} />
                        Mark as Resolved
                      </button>
                    )}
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

export default AdminQueryManagement;