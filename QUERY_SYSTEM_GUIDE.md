# EduNet.ai Query Management System

This document explains how the query management system works in EduNet.ai, allowing students to raise queries and admins to respond and resolve them.

## Features

### For Students:
- ✅ Submit queries about courses or general problems
- ✅ Track query status (Pending → Responded → Resolved)
- ✅ View query history and responses
- ✅ Get email notifications when queries are resolved
- ✅ Link queries to specific courses (optional)

### For Admins:
- ✅ View all student queries with filtering options
- ✅ Respond to queries with detailed answers
- ✅ Mark queries as resolved
- ✅ Send automated email notifications to students
- ✅ Search and filter queries by status, priority, and keywords

## System Workflow

1. **Student Submits Query**
   - Student logs into their dashboard
   - Goes to "My Queries" section
   - Fills out query form with:
     - Subject (required)
     - Description (required)
     - Related Course (optional)
   - Submits query (status = "pending")

2. **Admin Reviews Query**
   - Admin logs into admin dashboard
   - Goes to "Query Management" section
   - Views pending queries
   - Clicks on query to view details

3. **Admin Responds**
   - Admin writes a response
   - Clicks "Send Response" (status = "responded")
   - Student can view the response in their dashboard

4. **Admin Resolves Query**
   - After ensuring student is satisfied
   - Admin clicks "Mark as Resolved" (status = "resolved")
   - System automatically sends email notification to student

## Email Notification System

When a query is marked as resolved:
- Student receives an HTML-formatted email
- Email includes:
  - Query details (subject, course, dates)
  - Admin response
  - Link back to student dashboard
- Email is sent using SMTP (Gmail recommended)

## Setup Instructions

### 1. Backend Configuration

1. Install required packages:
```bash
cd backend
npm install nodemailer
```

2. Create `.env` file in backend folder:
```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/edunet

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d

# Email Configuration (Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
EMAIL_FROM=EduNet Support <noreply@edunet.ai>

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

3. Setup Gmail App Password:
   - Go to Google Account settings
   - Enable 2-Factor Authentication
   - Generate App Password for "Mail"
   - Use this password in EMAIL_PASS

### 2. Start the Services

1. Start Backend (Node.js):
```bash
cd backend
npm start
# or
node server.js
```

2. Start Frontend (React):
```bash
cd edunet
npm start
```

### 3. Database Schema

The Query model includes:
```javascript
{
  student: ObjectId (ref: User),
  studentName: String,
  studentEmail: String,
  course: ObjectId (ref: Course, optional),
  courseTitle: String (optional),
  subject: String (required),
  description: String (required),
  status: String (enum: ['pending', 'responded', 'resolved']),
  response: String (optional),
  respondedBy: ObjectId (ref: User, optional),
  respondedByName: String (optional),
  respondedAt: Date (optional),
  resolvedAt: Date (optional),
  priority: String (enum: ['low', 'medium', 'high']),
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Student Endpoints:
- `POST /api/queries` - Create new query
- `GET /api/queries/my-queries` - Get student's queries

### Admin Endpoints:
- `GET /api/queries` - Get all queries (with filters)
- `GET /api/queries/:id` - Get single query
- `PUT /api/queries/:id` - Update query (respond/resolve)
- `DELETE /api/queries/:id` - Delete query

## Frontend Components

### Student Dashboard:
- **QueryManagement.jsx** - Main component for students
  - New Query tab - Form to submit queries
  - My Queries tab - List of submitted queries with status

### Admin Dashboard:
- **AdminQueryManagement.jsx** - Main component for admins
  - Query list with filters
  - Response form
  - Status management

## Usage Examples

### Student Submitting a Query:
1. Login to student dashboard
2. Click "My Queries" in navigation
3. Click "New Query" tab
4. Fill form:
   - Subject: "Unable to access course materials"
   - Course: Select from dropdown (optional)
   - Description: "I'm having trouble accessing the video content for Module 3..."
5. Click "Submit Query"

### Admin Responding to Query:
1. Login to admin dashboard
2. Click "Query Management" in navigation
3. Find the query (use search/filters if needed)
4. Click "View Details"
5. Write response in text area
6. Click "Send Response"
7. Later, click "Mark as Resolved" when issue is fixed

## Troubleshooting

### Email Not Sending:
1. Check EMAIL_USER and EMAIL_PASS in .env
2. Ensure Gmail App Password is correct
3. Check Gmail account has 2FA enabled
4. Verify SMTP settings (host, port)

### Queries Not Appearing:
1. Check backend server is running on port 5000
2. Check MongoDB connection
3. Verify API endpoints in browser network tab
4. Check console for JavaScript errors

### Permission Issues:
1. Ensure user roles are correctly set in database
2. Check authentication middleware
3. Verify JWT tokens are valid

## Security Considerations

- All query endpoints require authentication
- Students can only view/create their own queries
- Admins can view/manage all queries
- Email content is sanitized to prevent XSS
- File uploads (if implemented) should be validated

## Future Enhancements

- File attachments for queries
- Query categories/tags
- Priority levels set by students
- Query templates for common issues
- Real-time notifications
- Query escalation system
- Analytics dashboard for query trends
