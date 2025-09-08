const express = require('express');
const router = express.Router();
const { 
  getCourses, 
  getCourse, 
  getMyCourses,
  createCourse, 
  updateCourse, 
  deleteCourse,
  enrollCourse,
  updateProgress,
  getCourseStats
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');
const { uploadCourseFiles, handleUploadError } = require('../middleware/upload');

// Public routes
router.get('/', getCourses);

// Admin routes (specific routes before general ones)
router.get('/stats', protect, authorize('admin'), getCourseStats);
router.get('/my-courses', protect, authorize('admin'), getMyCourses);
router.post('/', protect, authorize('admin'), uploadCourseFiles, handleUploadError, createCourse);
router.put('/:id', protect, authorize('admin'), updateCourse);
router.delete('/:id', protect, authorize('admin'), deleteCourse);

// Public route with parameter (must come after specific routes)
router.get('/:id', getCourse);

// Protected routes
router.post('/:id/enroll', protect, authorize('student'), enrollCourse);
router.put('/:id/progress', protect, authorize('student'), updateProgress);

module.exports = router;
