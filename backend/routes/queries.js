const express = require('express');
const router = express.Router();
const { 
  createQuery,
  getQueries,
  getMyQueries,
  getQuery,
  updateQuery,
  deleteQuery
} = require('../controllers/queryController');
const { protect, authorize } = require('../middleware/auth');

// Student routes
router.post('/', protect, authorize('student'), createQuery);
router.get('/my-queries', protect, authorize('student'), getMyQueries);

// Admin routes
router.get('/', protect, authorize('admin'), getQueries);
router.get('/:id', protect, authorize('admin'), getQuery);
router.put('/:id', protect, authorize('admin'), updateQuery);
router.delete('/:id', protect, authorize('admin'), deleteQuery);

module.exports = router;