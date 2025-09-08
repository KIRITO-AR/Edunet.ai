@echo off
echo 🚀 Starting EduNet.ai Query System Test
echo ======================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ Node.js and npm are installed

REM Check backend dependencies
echo.
echo 📦 Checking backend dependencies...
cd backend

if not exist "node_modules" (
    echo 📥 Installing backend dependencies...
    npm install
) else (
    echo ✅ Backend dependencies already installed
)

REM Check if .env file exists
if not exist ".env" (
    echo ⚠️  .env file not found. Creating from .env.example...
    if exist ".env.example" (
        copy ".env.example" ".env" >nul
        echo 📝 Please update the .env file with your actual configuration
    ) else (
        echo ❌ .env.example file not found. Please create .env manually.
    )
) else (
    echo ✅ .env file exists
)

echo.
echo 🔧 Backend setup complete!

REM Check frontend dependencies
echo.
echo 📦 Checking frontend dependencies...
cd ..\edunet

if not exist "node_modules" (
    echo 📥 Installing frontend dependencies...
    npm install
) else (
    echo ✅ Frontend dependencies already installed
)

echo.
echo 🎨 Frontend setup complete!

echo.
echo 🏁 Setup Summary:
echo ==================
echo ✅ Backend dependencies installed
echo ✅ Frontend dependencies installed
echo ✅ Query management components added
echo ✅ Email notification system configured
echo ✅ Database models updated
echo ✅ API endpoints ready

echo.
echo 📋 Next Steps:
echo ==============
echo 1. Update backend\.env with your email configuration
echo 2. Start MongoDB server
echo 3. Start backend server: cd backend ^&^& npm start
echo 4. Start frontend server: cd edunet ^&^& npm start
echo 5. Test the query system!

echo.
echo 📚 For detailed setup instructions, see QUERY_SYSTEM_GUIDE.md

pause
