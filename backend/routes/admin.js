const express = require('express');
const router = express.Router();
const { 
  getUsers, 
  getUserById, 
  updateUserStatus, 
  getAnalytics, 
  getCourseAnalytics 
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All routes require admin access
router.use(protect);
router.use(authorize('admin'));

// User management
router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id/status', updateUserStatus);

// Analytics
router.get('/analytics', getAnalytics);
router.get('/courses/analytics', getCourseAnalytics);

module.exports = router;
