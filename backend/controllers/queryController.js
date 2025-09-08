const Query = require('../models/Query');
const User = require('../models/User');
const Course = require('../models/Course');
const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

// @desc    Create a new query
// @route   POST /api/queries
// @access  Private/Student
const createQuery = async (req, res) => {
  try {
    const { course, subject, description } = req.body;
    
    // Validate required fields
    if (!subject || !description) {
      return res.status(400).json({ 
        success: false, 
        message: 'Subject and description are required' 
      });
    }

    // Create query object
    const queryData = {
      student: req.user._id,
      studentName: req.user.name,
      studentEmail: req.user.email,
      subject,
      description,
      status: 'pending'
    };

    // Add course info if provided
    if (course) {
      const courseDoc = await Course.findById(course);
      if (courseDoc) {
        queryData.course = course;
        queryData.courseTitle = courseDoc.course_title;
      }
    }

    const query = await Query.create(queryData);

    res.status(201).json({
      success: true,
      data: query,
      message: 'Query submitted successfully'
    });
  } catch (error) {
    console.error('Create query error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get all queries (admin only)
// @route   GET /api/queries
// @access  Private/Admin
const getQueries = async (req, res) => {
  try {
    const { status, priority, search } = req.query;
    
    let query = {};

    // Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }

    // Filter by priority
    if (priority && priority !== 'all') {
      query.priority = priority;
    }

    // Search functionality
    if (search) {
      query.$or = [
        { subject: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { studentName: { $regex: search, $options: 'i' } }
      ];
    }

    const queries = await Query.find(query)
      .populate('student', 'name email studentId')
      .populate('course', 'course_title')
      .populate('respondedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: queries.length,
      data: queries
    });
  } catch (error) {
    console.error('Get queries error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get queries for current student
// @route   GET /api/queries/my-queries
// @access  Private/Student
const getMyQueries = async (req, res) => {
  try {
    const queries = await Query.find({ student: req.user._id })
      .populate('course', 'course_title')
      .populate('respondedBy', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: queries.length,
      data: queries
    });
  } catch (error) {
    console.error('Get my queries error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Get single query
// @route   GET /api/queries/:id
// @access  Private
const getQuery = async (req, res) => {
  try {
    const query = await Query.findById(req.params.id)
      .populate('student', 'name email studentId')
      .populate('course', 'course_title')
      .populate('respondedBy', 'name');

    if (!query) {
      return res.status(404).json({ 
        success: false,
        message: 'Query not found' 
      });
    }

    // Check if user is authorized to view this query
    if (req.user.userType === 'student' && query.student.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false,
        message: 'Not authorized to view this query' 
      });
    }

    res.json({
      success: true,
      data: query
    });
  } catch (error) {
    console.error('Get query error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Update query (admin only)
// @route   PUT /api/queries/:id
// @access  Private/Admin
const updateQuery = async (req, res) => {
  try {
    const query = await Query.findById(req.params.id);

    if (!query) {
      return res.status(404).json({ 
        success: false,
        message: 'Query not found' 
      });
    }

    const { response, status, priority } = req.body;

    // Update fields if provided
    if (response !== undefined) {
      query.response = response;
    }

    if (status !== undefined) {
      query.status = status;
      
      // Set timestamps based on status
      if (status === 'responded' && !query.respondedAt) {
        query.respondedAt = new Date();
        query.respondedBy = req.user._id;
        query.respondedByName = req.user.name;
      }
      
      if (status === 'resolved' && !query.resolvedAt) {
        query.resolvedAt = new Date();
      }
    }

    if (priority !== undefined) {
      query.priority = priority;
    }

    await query.save();

    // If query is resolved, send email notification to student
    if (query.status === 'resolved') {
      try {
        // Configure nodemailer with SMTP settings from environment variables
        const transporter = nodemailer.createTransporter({
          host: process.env.EMAIL_HOST || 'smtp.gmail.com',
          port: process.env.EMAIL_PORT || 587,
          secure: false, // true for 465, false for other ports
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
          }
        });

        // Define email options
        const mailOptions = {
          from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
          to: query.studentEmail,
          subject: `Your query has been resolved - ${query.subject}`,
          text: `Hello ${query.studentName},
        
Your query with subject "${query.subject}" has been resolved.
        
Response from admin:
${query.response}

Thank you for using EduNet.ai!`
        };

        // Send email
        await transporter.sendMail(mailOptions);
        console.log('Email notification sent successfully to:', query.studentEmail);
      } catch (emailError) {
        console.error('Email notification error:', emailError);
      }
    }

    // Populate the updated query
    const updatedQuery = await Query.findById(query._id)
      .populate('student', 'name email studentId')
      .populate('course', 'course_title')
      .populate('respondedBy', 'name');

    res.json({
      success: true,
      data: updatedQuery,
      message: 'Query updated successfully'
    });
  } catch (error) {
    console.error('Update query error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error', 
      error: error.message 
    });
  }
};

// @desc    Delete query (admin only)
// @route   DELETE /api/queries/:id
// @access  Private/Admin
const deleteQuery = async (req, res) => {
  try {
    const query = await Query.findById(req.params.id);

    if (!query) {
      return res.status(404).json({ 
        success: false,
        message: 'Query not found' 
      });
    }

    await Query.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Query deleted successfully'
    });
  } catch (error) {
    console.error('Delete query error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error', 
      error: error.message 
    });
  }
};

module.exports = {
  createQuery,
  getQueries,
  getMyQueries,
  getQuery,
  updateQuery,
  deleteQuery
};