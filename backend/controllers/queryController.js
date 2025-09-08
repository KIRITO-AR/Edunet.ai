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
    if (query.status === 'resolved' && query.response) {
      try {
        await sendQueryResolvedEmail(query);
        console.log('Email notification sent successfully to:', query.studentEmail);
      } catch (emailError) {
        console.error('Email notification error:', emailError);
        // Don't fail the update if email fails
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

// Email service function
const sendQueryResolvedEmail = async (query) => {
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

  // Create HTML email template
  const htmlTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #4f46e5; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background-color: #f8f9fa; padding: 20px; border-radius: 0 0 8px 8px; }
            .query-info { background-color: white; padding: 15px; border-radius: 5px; margin: 15px 0; }
            .response-box { background-color: #e7f3ff; padding: 15px; border-left: 4px solid #4f46e5; margin: 15px 0; }
            .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
            .btn { display: inline-block; background-color: #4f46e5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h2>🎉 Your Query Has Been Resolved!</h2>
                <p>EduNet.ai Support Team</p>
            </div>
            <div class="content">
                <p>Hello <strong>${query.studentName}</strong>,</p>
                
                <p>We're happy to inform you that your query has been resolved by our support team.</p>
                
                <div class="query-info">
                    <h3>📝 Query Details:</h3>
                    <p><strong>Subject:</strong> ${query.subject}</p>
                    <p><strong>Submitted on:</strong> ${new Date(query.createdAt).toLocaleDateString()}</p>
                    <p><strong>Resolved on:</strong> ${new Date(query.resolvedAt).toLocaleDateString()}</p>
                    ${query.courseTitle ? `<p><strong>Related Course:</strong> ${query.courseTitle}</p>` : ''}
                </div>
                
                <div class="response-box">
                    <h3>💬 Admin Response:</h3>
                    <p>${query.response}</p>
                    ${query.respondedByName ? `<p><em>- ${query.respondedByName}</em></p>` : ''}
                </div>
                
                <p>If you have any additional questions or need further assistance, please don't hesitate to submit a new query through your student dashboard.</p>
                
                <p style="text-align: center;">
                    <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/student-dashboard" class="btn">Go to Dashboard</a>
                </p>
                
                <div class="footer">
                    <p>Thank you for using EduNet.ai!</p>
                    <p>This is an automated message. Please do not reply to this email.</p>
                </div>
            </div>
        </div>
    </body>
    </html>
  `;

  // Define email options
  const mailOptions = {
    from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
    to: query.studentEmail,
    subject: `✅ Query Resolved: ${query.subject} - EduNet.ai`,
    text: `Hello ${query.studentName},

Your query with subject "${query.subject}" has been resolved.

Response from admin:
${query.response}

Resolved by: ${query.respondedByName || 'Support Team'}
Resolved on: ${new Date(query.resolvedAt).toLocaleDateString()}

Thank you for using EduNet.ai!

Best regards,
EduNet.ai Support Team`,
    html: htmlTemplate
  };

  // Send email
  await transporter.sendMail(mailOptions);
};

module.exports = {
  createQuery,
  getQueries,
  getMyQueries,
  getQuery,
  updateQuery,
  deleteQuery
};