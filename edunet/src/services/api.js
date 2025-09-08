const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to clear authentication data
const clearAuthData = () => {
  localStorage.removeItem('auth');
  console.warn('Authentication data cleared due to errors');
};

// Helper function to get token from localStorage
const getAuthToken = () => {
  try {
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      const authData = JSON.parse(storedAuth);
      return authData.token;
    }
  } catch (error) {
    console.error('Error getting auth token:', error);
    clearAuthData(); // Clear corrupted data
  }
  return null;
};

// Helper function to create headers with authentication
const getHeaders = (includeAuth = false, customHeaders = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...customHeaders
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token && token !== 'null' && token !== 'undefined') {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  let data;
  
  try {
    data = await response.json();
  } catch (err) {
    throw new Error('Invalid response format from server');
  }
  
  if (!response.ok) {
    if (response.status === 401) {
      // Clear stored auth data on unauthorized
      console.warn('Authentication failed, clearing stored data');
      clearAuthData();
      window.location.href = '/login';
    }
    throw new Error(data.message || `HTTP ${response.status}: ${response.statusText}`);
  }
  
  return data;
};

// Auth API calls
export const authAPI = {
  // Register new user
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  // Login user
  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },

  // Get current user profile
  getMe: async (token) => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Update user profile
  updateProfile: async (userData, token) => {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },
};

// Courses API calls
export const coursesAPI = {
  // Get all courses
  getCourses: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/courses?${params}`);
    return handleResponse(response);
  },

  // Get course statistics
  getCourseStats: async () => {
    const response = await fetch(`${API_BASE_URL}/courses/stats`);
    return handleResponse(response);
  },

  // Get single course
  getCourse: async (courseId) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`);
    return handleResponse(response);
  },

  // Enroll in course
  enrollCourse: async (courseId) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}/enroll`, {
      method: 'POST',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Update course progress
  updateProgress: async (courseId, progress) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}/progress`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify({ progress }),
    });
    return handleResponse(response);
  },

  // Admin: Get my courses
  getMyCourses: async () => {
    const response = await fetch(`${API_BASE_URL}/courses/my-courses`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Admin: Create course with file upload
  createCourse: async (courseData, files = null) => {
    const formData = new FormData();
    
    // Add course data to form data
    Object.keys(courseData).forEach(key => {
      if (Array.isArray(courseData[key])) {
        formData.append(key, JSON.stringify(courseData[key]));
      } else {
        formData.append(key, courseData[key]);
      }
    });
    
    // Add files if provided
    if (files) {
      if (files.image) {
        formData.append('image', files.image);
      }
      if (files.attachments && files.attachments.length > 0) {
        files.attachments.forEach((file) => {
          formData.append('files', file);
        });
      }
    }
    
    const headers = getHeaders(true);
    // Remove Content-Type for FormData to let browser set it with boundary
    delete headers['Content-Type'];
    
    const response = await fetch(`${API_BASE_URL}/courses`, {
      method: 'POST',
      headers: headers,
      body: formData,
    });
    return handleResponse(response);
  },

  // Admin: Update course
  updateCourse: async (courseId, courseData) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(courseData),
    });
    return handleResponse(response);
  },

  // Admin: Delete course
  deleteCourse: async (courseId) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// Admin API calls
export const adminAPI = {
  // Get all users
  getUsers: async (filters = {}, token) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/admin/users?${params}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Get user by ID
  getUserById: async (userId, token) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${userId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Update user status
  updateUserStatus: async (userId, status, token) => {
    const response = await fetch(`${API_BASE_URL}/admin/users/${userId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    return handleResponse(response);
  },

  // Get analytics
  getAnalytics: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/analytics`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Get course analytics
  getCourseAnalytics: async (token) => {
    const response = await fetch(`${API_BASE_URL}/admin/courses/analytics`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },
};

// Health check
export const healthCheck = async () => {
  const response = await fetch(`${API_BASE_URL}/health`);
  return handleResponse(response);
};

// Query API calls
export const queryAPI = {
  // Create a new query
  createQuery: async (queryData) => {
    const response = await fetch(`${API_BASE_URL}/queries`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(queryData),
    });
    return handleResponse(response);
  },

  // Get all queries (admin)
  getQueries: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/queries?${params}`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Get my queries (student)
  getMyQueries: async () => {
    const response = await fetch(`${API_BASE_URL}/queries/my-queries`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Get single query
  getQuery: async (queryId) => {
    const response = await fetch(`${API_BASE_URL}/queries/${queryId}`, {
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },

  // Update query (admin)
  updateQuery: async (queryId, queryData) => {
    const response = await fetch(`${API_BASE_URL}/queries/${queryId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(queryData),
    });
    return handleResponse(response);
  },

  // Delete query (admin)
  deleteQuery: async (queryId) => {
    const response = await fetch(`${API_BASE_URL}/queries/${queryId}`, {
      method: 'DELETE',
      headers: getHeaders(true),
    });
    return handleResponse(response);
  },
};

// Default export with unified API interface
const api = {
  // Auth methods
  register: (userData) => authAPI.register(userData),
  login: (credentials) => authAPI.login(credentials),
  getMe: () => {
    const token = localStorage.getItem('token');
    return authAPI.getMe(token);
  },
  updateProfile: (userData) => {
    const token = localStorage.getItem('token');
    return authAPI.updateProfile(userData, token);
  },

  // Course methods
  getCourses: (filters) => coursesAPI.getCourses(filters),
  getCourseStats: () => coursesAPI.getCourseStats(),
  getCourse: (courseId) => coursesAPI.getCourse(courseId),
  enrollCourse: coursesAPI.enrollCourse,
  updateProgress: coursesAPI.updateProgress,

  // Admin course methods
  getMyCourses: coursesAPI.getMyCourses,
  createCourse: (courseData, files) => coursesAPI.createCourse(courseData, files),
  updateCourse: coursesAPI.updateCourse,
  deleteCourse: coursesAPI.deleteCourse,

  // Admin methods
  getUsers: (filters) => {
    const token = localStorage.getItem('token');
    return adminAPI.getUsers(filters, token);
  },
  getUserById: (userId) => {
    const token = localStorage.getItem('token');
    return adminAPI.getUserById(userId, token);
  },
  updateUserStatus: (userId, status) => {
    const token = localStorage.getItem('token');
    return adminAPI.updateUserStatus(userId, status, token);
  },
  getAnalytics: () => {
    const token = localStorage.getItem('token');
    return adminAPI.getAnalytics(token);
  },
  getCourseAnalytics: () => {
    const token = localStorage.getItem('token');
    return adminAPI.getCourseAnalytics(token);
  },

  // Query methods
  createQuery: queryAPI.createQuery,
  getQueries: queryAPI.getQueries,
  getMyQueries: queryAPI.getMyQueries,
  getQuery: queryAPI.getQuery,
  updateQuery: queryAPI.updateQuery,
  deleteQuery: queryAPI.deleteQuery,

  // Health check
  healthCheck: () => healthCheck()
};

export default api;
