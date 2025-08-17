const express = require('express');
const router = express.Router();
const { 
  getCourses, 
  getCourse, 
  createCourse, 
  updateCourse, 
  deleteCourse,
  enrollCourse,
  updateProgress,
  getCourseStats
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getCourses);
router.get('/stats', getCourseStats);
router.get('/:id', getCourse);

// Protected routes
router.post('/:id/enroll', protect, authorize('student'), enrollCourse);
router.put('/:id/progress', protect, authorize('student'), updateProgress);

// Admin routes
router.post('/', protect, authorize('admin'), createCourse);
router.put('/:id', protect, authorize('admin'), updateCourse);
router.delete('/:id', protect, authorize('admin'), deleteCourse);

module.exports = router;
