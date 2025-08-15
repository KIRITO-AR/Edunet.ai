import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'student' or 'admin'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session on component mount
    const storedUser = localStorage.getItem('edunet_user');
    const storedUserType = localStorage.getItem('edunet_user_type');
    
    if (storedUser && storedUserType) {
      setUser(JSON.parse(storedUser));
      setUserType(storedUserType);
    }
    setLoading(false);
  }, []);

  const login = async (email, password, type) => {
    setLoading(true);
    try {
      // Mock authentication - in a real app, this would be an API call
      const mockUsers = {
        student: [
          { 
            id: 1, 
            email: 'student@demo.com', 
            password: 'password', 
            name: 'John Smith',
            studentId: 'STU001',
            location: 'New York',
            phone: '+1-555-0123',
            enrolledCourses: [1, 3]
          },
          { 
            id: 2, 
            email: 'jane@demo.com', 
            password: 'password', 
            name: 'Jane Doe',
            studentId: 'STU002',
            location: 'California',
            phone: '+1-555-0124',
            enrolledCourses: [2]
          }
        ],
        admin: [
          { 
            id: 1, 
            email: 'admin@demo.com', 
            password: 'admin123', 
            name: 'Admin User',
            role: 'Administrator'
          }
        ]
      };

      const users = mockUsers[type] || [];
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        const userWithoutPassword = { ...user };
        delete userWithoutPassword.password;
        
        setUser(userWithoutPassword);
        setUserType(type);
        
        // Store in localStorage for persistence
        localStorage.setItem('edunet_user', JSON.stringify(userWithoutPassword));
        localStorage.setItem('edunet_user_type', type);
        
        setLoading(false);
        return { success: true };
      } else {
        setLoading(false);
        return { success: false, error: 'Invalid credentials' };
      }
    } catch (error) {
      setLoading(false);
      return { success: false, error: 'Login failed' };
    }
  };

  const logout = () => {
    setUser(null);
    setUserType(null);
    localStorage.removeItem('edunet_user');
    localStorage.removeItem('edunet_user_type');
  };

  const value = {
    user,
    userType,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
