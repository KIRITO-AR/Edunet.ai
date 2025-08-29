# EduNet.ai - Educational Course Management Platform

A comprehensive educational platform built with React frontend, Node.js/Express backend, and FastAPI chatbot service. This platform allows students to browse and enroll in courses, while administrators can manage course content and track student progress.

## 🏗️ Project Architecture

```
EduNet.ai/
├── frontend/ (edunet/)     # React + Vite Frontend
├── backend/               # Node.js + Express Backend + FastAPI Chatbot
└── README.md              # This file
```

## 🚀 Features

- **Student Portal**: Course browsing, enrollment, progress tracking
- **Admin Dashboard**: Course management, student analytics, content creation
- **AI Chatbot**: Educational assistance powered by Google Gemini AI
- **File Upload**: Direct image and document uploads for courses
- **Category Filtering**: Hardware, Software, and other course categories
- **JWT Authentication**: Secure user authentication and authorization
- **Responsive Design**: Mobile-friendly interface

## 📁 Project Structure

### Frontend (React + Vite) - `edunet/`

#### 📄 JSX Components and Their Functions:

**Main Application Files:**
- `src/App.jsx` - Main application component with routing
- `src/main.jsx` - Application entry point and React DOM rendering

**Pages (src/pages/):**
- `Login.jsx` - User authentication page for students and admins
  - Handles login/register forms
  - User type selection (Student/Admin/Instructor)
  - JWT token management
  - Demo account access

- `StudentDashboard.jsx` - Student portal interface
  - Course browsing and searching
  - Category filtering (Hardware/Software/etc.)
  - Enrollment management
  - Progress tracking
  - Course recommendations

- `AdminDashboard.jsx` - Administrative panel
  - User management (students/instructors)
  - Course analytics and statistics
  - System monitoring
  - Content moderation

- `CourseDetails.jsx` - Detailed course information page
  - Course syllabus and learning objectives
  - Instructor information
  - Enrollment and pricing details
  - Student reviews and ratings

**Components (src/components/):**
- `CourseManagement.jsx` - Course creation and editing interface
  - Form-based course creation
  - File upload functionality (images/documents)
  - Course metadata management
  - Category assignment

- `Chatbot.jsx` - AI-powered educational assistant
  - Integration with FastAPI chatbot service
  - Context-aware educational support
  - Course-specific help

**Services (src/services/):**
- `api.js` - API service layer for backend communication
- `authService.js` - Authentication utilities and token management

**Utilities:**
- `hooks/useAuth.js` - Custom React hook for authentication state
- `contexts/AuthContext.js` - Global authentication context
- `data/mockData.js` - Sample data for development

### Backend (Node.js + Express) - `backend/`

#### 🐍 Python Files and Their Functions:

**FastAPI Chatbot Service:**
- `main.py` - FastAPI application server for chatbot
  - CORS configuration for frontend integration
  - Health check endpoints
  - Chatbot API routing
  - Serves on port 8000

- `app.py` - Alternative FastAPI entry point
  - Simplified chatbot API setup
  - Development server configuration

- `run.py` - Production server runner
  - Uvicorn server configuration
  - Environment-specific settings

- `chatbot/chatbot.py` - Core AI chatbot logic
  - Google Gemini AI integration
  - Educational context filtering
  - Course recommendation engine
  - Error handling and fallbacks

- `chatbot/routes.py` - FastAPI route definitions
  - `/chat` endpoint for conversation
  - `/recommend` endpoint for course suggestions
  - Request/response validation

- `chatbot/main.py` - Chatbot module entry point
- `chatbot/__init__.py` - Python package initialization

#### 🟢 JavaScript/Node.js Files:

**Main Server:**
- `server.js` - Express.js main server (port 5000)
  - Database connection (MongoDB)
  - Middleware configuration
  - API route registration
  - File upload handling

**Models (models/):**
- `User.js` - User data model and schema
  - Student/Admin/Instructor roles
  - Authentication fields
  - Profile information

- `Course.js` - Course data model and schema
  - Course metadata and content
  - Category classification
  - File attachment support
  - Enrollment tracking

**Controllers (controllers/):**
- `authController.js` - User authentication logic
  - Login/register endpoints
  - JWT token generation
  - Password hashing

- `courseController.js` - Course management logic
  - CRUD operations for courses
  - File upload processing
  - Category filtering
  - Enrollment management

- `userController.js` - User management operations

**Middleware (middleware/):**
- `auth.js` - JWT authentication middleware
  - Token validation
  - Protected route access
  - Error handling

- `upload.js` - File upload middleware (Multer)
  - Image and document processing
  - File type validation
  - Storage configuration

**Routes (routes/):**
- `authRoutes.js` - Authentication API endpoints
- `courseRoutes.js` - Course management API endpoints
- `userRoutes.js` - User management API endpoints

**Database:**
- `seeder.js` - Database seeding script
  - Sample course data generation
  - Category assignment
  - Demo user creation

**Configuration:**
- `config/database.js` - MongoDB connection configuration
- `.env` - Environment variables (API keys, database URLs)
- `pyproject.toml` - Python dependencies and project configuration

## 🛠️ Installation & Setup

### Prerequisites

- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **MongoDB** (local or cloud instance)
- **Google Gemini API Key** (for chatbot functionality)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd EduNet.ai
```

### 2. Backend Setup (Node.js + Express)

```bash
# Navigate to backend directory
cd backend

# Install Node.js dependencies
npm install

# Install Python dependencies
pip install -r requirements.txt
# OR using poetry (if available)
poetry install

# Create environment file
cp .env.example .env
# Edit .env file with your configurations:
# - MONGO_URI=your_mongodb_connection_string
# - JWT_SECRET=your_jwt_secret_key
# - GEMINI_API_KEY=your_google_gemini_api_key
```

### 3. Frontend Setup (React + Vite)

```bash
# Navigate to frontend directory
cd edunet

# Install dependencies
npm install

# Create environment file (if needed)
# Configure API endpoints in src/services/api.js
```

### 4. Environment Configuration

#### Backend (.env file):
```env
# Database
MONGO_URI=mongodb://localhost:27017/edunet
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/edunet

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d

# AI Chatbot
GEMINI_API_KEY=your_google_gemini_api_key_here

# Server
PORT=5000
NODE_ENV=development
```

#### Get Google Gemini API Key:
1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key to your `.env` file

### 5. Database Setup

```bash
# Start MongoDB (if running locally)
mongod

# Seed the database with sample data
cd backend
node seeder.js
```

## 🚦 Running the Application

### Development Mode (Recommended)

**Terminal 1 - Backend (Node.js):**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Chatbot Service (Python):**
```bash
cd backend
python main.py
# Runs on http://localhost:8000
```

**Terminal 3 - Frontend (React):**
```bash
cd edunet
npm run dev
# Runs on http://localhost:5173
```

### Production Mode

**Backend:**
```bash
cd backend
npm start
```

**Chatbot:**
```bash
cd backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

**Frontend:**
```bash
cd edunet
npm run build
npm run preview
```

## 🔧 Key Dependencies

### Frontend Dependencies
- `react` ^19.1.1 - UI library
- `react-router-dom` ^7.8.0 - Client-side routing
- `lucide-react` ^0.539.0 - Icon library
- `vite` ^7.1.2 - Build tool and dev server

### Backend Dependencies (Node.js)
- `express` ^4.18.2 - Web framework
- `mongoose` ^8.17.1 - MongoDB ODM
- `jsonwebtoken` ^9.0.2 - JWT authentication
- `bcryptjs` ^3.0.2 - Password hashing
- `multer` ^1.4.5-lts.1 - File upload handling
- `cors` ^2.8.5 - Cross-origin requests
- `dotenv` ^17.2.1 - Environment variables

### Backend Dependencies (Python)
- `fastapi` - Web framework for chatbot API
- `uvicorn` - ASGI server
- `google-generativeai` - Google Gemini AI integration
- `python-dotenv` - Environment variable loading

## 🎯 Usage Guide

### For Students:
1. **Register/Login**: Access the platform via login page
2. **Browse Courses**: Use search and category filters
3. **Enroll**: Click "Enroll Now" on desired courses
4. **Track Progress**: Monitor learning progress in dashboard
5. **Get Help**: Use AI chatbot for course assistance

### For Administrators:
1. **Login as Admin**: Use admin credentials
2. **Manage Courses**: Create, edit, delete courses
3. **Upload Content**: Add images and files to courses
4. **Monitor Users**: Track student enrollment and progress
5. **Analytics**: View platform statistics and reports

### For Instructors:
1. **Course Creation**: Use CourseManagement component
2. **Content Upload**: Add course materials and media
3. **Student Management**: Track enrollments and progress

## 🐛 Troubleshooting

### Common Issues:

**Port 5000 already in use:**
```bash
# Kill process using port 5000
npx kill-port 5000
# OR change port in backend/server.js
```

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGO_URI in .env file
- Verify database permissions

**JWT Malformed Error:**
- Clear browser localStorage
- Check JWT_SECRET in .env
- Ensure token format is correct

**File Upload Not Working:**
- Verify multer dependency is installed
- Check upload directory permissions
- Ensure file size limits are appropriate

**Chatbot Not Responding:**
- Verify GEMINI_API_KEY in .env
- Check Python server is running on port 8000
- Ensure proper CORS configuration

## 📧 Support

For technical issues or questions:
1. Check the troubleshooting section above
2. Review console logs for error messages
3. Ensure all dependencies are properly installed
4. Verify environment variables are correctly configured

## 🔐 Security Notes

- Keep your `.env` file secure and never commit it to version control
- Use strong JWT secrets in production
- Implement proper file upload validation
- Regular security updates for dependencies
- Use HTTPS in production environments

---

**Happy Learning with EduNet.ai! 🎓**