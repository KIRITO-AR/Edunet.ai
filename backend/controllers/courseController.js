const Course = require('../models/Course');
const User = require('../models/User');
const path = require('path');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = async (req, res) => {
  try {
    const { difficulty, certificate_type, category, search, sort, organization } = req.query;
    
    let query = { status: 'Active' };

    // Filter by difficulty
    if (difficulty) {
      query.course_difficulty = difficulty;
    }

    // Filter by certificate type
    if (certificate_type) {
      query.course_Certificate_type = certificate_type;
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by organization
    if (organization) {
      query.course_organization = { $regex: organization, $options: 'i' };
    }

    // Search functionality
    if (search) {
      query.$or = [
        { course_title: { $regex: search, $options: 'i' } },
        { course_organization: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = {};
    if (sort === 'price-low') {
      sortOption = { price: 1 };
    } else if (sort === 'price-high') {
      sortOption = { price: -1 };
    } else if (sort === 'rating') {
      sortOption = { course_rating: -1 };
    } else if (sort === 'students') {
      sortOption = { course_students_enrolled: -1 };
    } else if (sort === 'title') {
      sortOption = { course_title: 1 };
    } else {
      sortOption = { createdAt: -1 };
    }

    const courses = await Course.find(query).sort(sortOption);

    res.json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    console.error('Get courses error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({
      success: true,
      data: course
    });
  } catch (error) {
    console.error('Get course error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Create course
// @route   POST /api/courses
// @access  Private/Admin
const createCourse = async (req, res) => {
  try {
    // Prepare course data
    const courseData = {
      ...req.body,
      createdBy: req.user._id,
      createdByName: req.user.name
    };

    // Handle uploaded image
    if (req.files && req.files.image && req.files.image[0]) {
      const imageFile = req.files.image[0];
      courseData.imageFile = {
        filename: imageFile.filename,
        originalName: imageFile.originalname,
        size: imageFile.size,
        url: `/uploads/images/${imageFile.filename}`
      };
      // Use uploaded image instead of URL
      courseData.image = courseData.imageFile.url;
    }

    // Handle uploaded files
    if (req.files && req.files.files) {
      courseData.attachedFiles = req.files.files.map(file => ({
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype,
        url: `/uploads/files/${file.filename}`
      }));
    }

    const course = await Course.create(courseData);

    res.status(201).json({
      success: true,
      data: course,
      message: 'Course created successfully'
    });
  } catch (error) {
    console.error('Create course error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get courses created by current admin
// @route   GET /api/courses/my-courses
// @access  Private/Admin
const getMyCourses = async (req, res) => {
  try {
    const courses = await Course.find({ createdBy: req.user._id })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: courses.length,
      data: courses
    });
  } catch (error) {
    console.error('Get my courses error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Update course (only if created by current admin)
// @route   PUT /api/courses/:id
// @access  Private/Admin
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if the current admin created this course
    if (course.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        message: 'Not authorized to update this course' 
      });
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      {
        new: true,
        runValidators: true
      }
    );

    res.json({
      success: true,
      data: updatedCourse,
      message: 'Course updated successfully'
    });
  } catch (error) {
    console.error('Update course error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Delete course (only if created by current admin)
// @route   DELETE /api/courses/:id
// @access  Private/Admin
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if the current admin created this course
    if (course.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        message: 'Not authorized to delete this course' 
      });
    }

    await Course.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    console.error('Delete course error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Enroll in course
// @route   POST /api/courses/:id/enroll
// @access  Private
const enrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    const user = await User.findById(req.user._id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if already enrolled
    const alreadyEnrolled = user.enrolledCourses.find(
      enrollment => enrollment.courseId.toString() === req.params.id
    );

    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Add course to user's enrolled courses
    user.enrolledCourses.push({
      courseId: req.params.id,
      enrolledAt: new Date(),
      progress: 0,
      status: 'in-progress'
    });

    // Update total spent
    user.totalSpent += course.price;

    await user.save();

    res.json({
      success: true,
      message: 'Successfully enrolled in course',
      data: {
        courseId: req.params.id,
        enrolledAt: new Date(),
        progress: 0,
        status: 'in-progress'
      }
    });
  } catch (error) {
    console.error('Enroll course error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Update course progress
// @route   PUT /api/courses/:id/progress
// @access  Private
const updateProgress = async (req, res) => {
  try {
    const { progress } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Find the enrollment
    const enrollment = user.enrolledCourses.find(
      enrollment => enrollment.courseId.toString() === req.params.id
    );

    if (!enrollment) {
      return res.status(404).json({ message: 'Not enrolled in this course' });
    }

    // Update progress
    enrollment.progress = Math.min(100, Math.max(0, progress));

    // Check if course is completed
    if (enrollment.progress === 100 && enrollment.status !== 'completed') {
      enrollment.status = 'completed';
      
      // Add to completed courses
      user.completedCourses.push({
        courseId: req.params.id,
        completedAt: new Date(),
        certificate: `CERT-${Date.now()}`
      });
    }

    await user.save();

    res.json({
      success: true,
      message: 'Progress updated successfully',
      data: {
        progress: enrollment.progress,
        status: enrollment.status
      }
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get course statistics
// @route   GET /api/courses/stats
// @access  Public
const getCourseStats = async (req, res) => {
  try {
    const totalCourses = await Course.countDocuments({ status: 'Active' });
    const avgRating = await Course.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: null, avgRating: { $avg: '$course_rating' } } }
    ]);

    const difficultyStats = await Course.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: '$course_difficulty', count: { $sum: 1 } } }
    ]);

    const certificateTypeStats = await Course.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: '$course_Certificate_type', count: { $sum: 1 } } }
    ]);

    const topOrganizations = await Course.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: '$course_organization', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        totalCourses,
        avgRating: avgRating[0]?.avgRating || 0,
        difficultyStats,
        certificateTypeStats,
        topOrganizations
      }
    });
  } catch (error) {
    console.error('Get course stats error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

module.exports = {
  getCourses,
  getCourse,
  getMyCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  enrollCourse,
  updateProgress,
  getCourseStats
};
