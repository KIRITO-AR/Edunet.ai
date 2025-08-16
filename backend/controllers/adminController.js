const User = require('../models/User');
const Course = require('../models/Course');

// @desc    Get all users (admin only)
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const { search, userType, status, sort } = req.query;
    
    let query = {};

    // Filter by user type
    if (userType) {
      query.userType = userType;
    }

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Search functionality
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = {};
    if (sort === 'name') {
      sortOption = { name: 1 };
    } else if (sort === 'dateJoined') {
      sortOption = { dateJoined: -1 };
    } else if (sort === 'totalSpent') {
      sortOption = { totalSpent: -1 };
    } else {
      sortOption = { createdAt: -1 };
    }

    const users = await User.find(query)
      .select('-password')
      .populate('enrolledCourses.courseId')
      .populate('completedCourses.courseId')
      .sort(sortOption);

    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get user by ID (admin only)
// @route   GET /api/admin/users/:id
// @access  Private/Admin
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('enrolledCourses.courseId')
      .populate('completedCourses.courseId');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Update user status (admin only)
// @route   PUT /api/admin/users/:id/status
// @access  Private/Admin
const updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.status = status;
    await user.save();

    res.json({
      success: true,
      message: 'User status updated successfully',
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        status: user.status
      }
    });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get dashboard analytics (admin only)
// @route   GET /api/admin/analytics
// @access  Private/Admin
const getAnalytics = async (req, res) => {
  try {
    // Get total counts
    const totalStudents = await User.countDocuments({ userType: 'student' });
    const totalAdmins = await User.countDocuments({ userType: 'admin' });
    const totalCourses = await Course.countDocuments({ status: 'Active' });
    
    // Get total enrollments
    const students = await User.find({ userType: 'student' });
    const totalEnrollments = students.reduce((total, student) => {
      return total + student.enrolledCourses.length;
    }, 0);

    // Get total revenue
    const totalRevenue = students.reduce((total, student) => {
      return total + student.totalSpent;
    }, 0);

    // Get location statistics
    const locationStats = await User.aggregate([
      { $match: { userType: 'student' } },
      { $group: { _id: '$location', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Get popular courses
    const popularCourses = await Course.find({ status: 'Active' })
      .sort({ students: -1 })
      .limit(10)
      .select('title students rating');

    // Get category statistics
    const categoryStats = await Course.aggregate([
      { $match: { status: 'Active' } },
      { $group: { _id: '$category', count: { $sum: 1 }, totalStudents: { $sum: '$students' } } },
      { $sort: { totalStudents: -1 } }
    ]);

    // Get recent enrollments
    const recentEnrollments = await User.find({ userType: 'student' })
      .populate('enrolledCourses.courseId')
      .sort({ 'enrolledCourses.enrolledAt': -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        overview: {
          totalStudents,
          totalAdmins,
          totalCourses,
          totalEnrollments,
          totalRevenue
        },
        locationStats,
        popularCourses,
        categoryStats,
        recentEnrollments
      }
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get course analytics (admin only)
// @route   GET /api/admin/courses/analytics
// @access  Private/Admin
const getCourseAnalytics = async (req, res) => {
  try {
    const courses = await Course.find({ status: 'Active' })
      .populate({
        path: 'enrolledStudents',
        select: 'name location enrolledCourses',
        match: { userType: 'student' }
      });

    const courseAnalytics = courses.map(course => {
      const enrolledStudents = course.enrolledStudents || [];
      
      return {
        _id: course._id,
        title: course.title,
        category: course.category,
        level: course.level,
        students: course.students,
        rating: course.rating,
        price: course.price,
        revenue: course.students * course.price,
        enrolledStudents: enrolledStudents.map(student => ({
          name: student.name,
          location: student.location,
          progress: student.enrolledCourses.find(
            enrollment => enrollment.courseId.toString() === course._id.toString()
          )?.progress || 0
        }))
      };
    });

    res.json({
      success: true,
      data: courseAnalytics
    });
  } catch (error) {
    console.error('Get course analytics error:', error);
    res.status(500).json({ 
      message: 'Server error', 
      error: error.message 
    });
  }
};

module.exports = {
  getUsers,
  getUserById,
  updateUserStatus,
  getAnalytics,
  getCourseAnalytics
};
