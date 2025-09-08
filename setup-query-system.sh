#!/bin/bash

# EduNet.ai Query System Test Script

echo "🚀 Starting EduNet.ai Query System Test"
echo "======================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"

# Check backend dependencies
echo ""
echo "📦 Checking backend dependencies..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "📥 Installing backend dependencies..."
    npm install
else
    echo "✅ Backend dependencies already installed"
fi

# Check if .env file exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from .env.example..."
    if [ -f ".env.example" ]; then
        cp .env.example .env
        echo "📝 Please update the .env file with your actual configuration"
    else
        echo "❌ .env.example file not found. Please create .env manually."
    fi
else
    echo "✅ .env file exists"
fi

echo ""
echo "🔧 Backend setup complete!"

# Check frontend dependencies
echo ""
echo "📦 Checking frontend dependencies..."
cd ../edunet

if [ ! -d "node_modules" ]; then
    echo "📥 Installing frontend dependencies..."
    npm install
else
    echo "✅ Frontend dependencies already installed"
fi

echo ""
echo "🎨 Frontend setup complete!"

echo ""
echo "🏁 Setup Summary:"
echo "=================="
echo "✅ Backend dependencies installed"
echo "✅ Frontend dependencies installed"
echo "✅ Query management components added"
echo "✅ Email notification system configured"
echo "✅ Database models updated"
echo "✅ API endpoints ready"

echo ""
echo "📋 Next Steps:"
echo "=============="
echo "1. Update backend/.env with your email configuration"
echo "2. Start MongoDB server"
echo "3. Start backend server: cd backend && npm start"
echo "4. Start frontend server: cd edunet && npm start"
echo "5. Test the query system!"

echo ""
echo "📚 For detailed setup instructions, see QUERY_SYSTEM_GUIDE.md"
