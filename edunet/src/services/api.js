const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    if (response.status === 401) {
      // Clear stored auth data on unauthorized
      localStorage.removeItem('auth');
      window.location.href = '/login';
    }
    throw new Error(data.message || 'Something went wrong');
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
  enrollCourse: async (courseId, token) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}/enroll`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Update course progress
  updateProgress: async (courseId, progress, token) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ progress }),
    });
    return handleResponse(response);
  },

  // Admin: Get my courses
  getMyCourses: async (token) => {
    const response = await fetch(`${API_BASE_URL}/courses/my-courses`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return handleResponse(response);
  },

  // Admin: Create course
  createCourse: async (courseData, token) => {
    const response = await fetch(`${API_BASE_URL}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(courseData),
    });
    return handleResponse(response);
  },

  // Admin: Update course
  updateCourse: async (courseId, courseData, token) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(courseData),
    });
    return handleResponse(response);
  },

  // Admin: Delete course
  deleteCourse: async (courseId, token) => {
    const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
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
  enrollCourse: (courseId) => {
    const token = localStorage.getItem('token');
    return coursesAPI.enrollCourse(courseId, token);
  },
  updateProgress: (courseId, progress) => {
    const token = localStorage.getItem('token');
    return coursesAPI.updateProgress(courseId, progress, token);
  },

  // Admin course methods
  getMyCourses: () => {
    const token = localStorage.getItem('token');
    return coursesAPI.getMyCourses(token);
  },
  createCourse: (courseData) => {
    const token = localStorage.getItem('token');
    return coursesAPI.createCourse(courseData, token);
  },
  updateCourse: (courseId, courseData) => {
    const token = localStorage.getItem('token');
    return coursesAPI.updateCourse(courseId, courseData, token);
  },
  deleteCourse: (courseId) => {
    const token = localStorage.getItem('token');
    return coursesAPI.deleteCourse(courseId, token);
  },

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

  // Health check
  healthCheck: () => healthCheck()
};

export default api;
