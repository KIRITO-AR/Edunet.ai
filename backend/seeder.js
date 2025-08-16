const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Course = require('./models/Course');

// Load env vars
dotenv.config();

console.log('MONGODB_URI:', process.env.MONGODB_URI);

// Connect to database
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Sample courses data
const courses = [
  {
    title: 'Complete React Developer Course',
    description: 'Learn React from scratch to advanced concepts including hooks, context, and Redux.',
    category: 'Programming',
    level: 'Intermediate',
    instructor: {
      name: 'John Smith',
      bio: 'Senior React Developer with 8+ years of experience',
      expertise: ['React', 'JavaScript', 'Node.js', 'TypeScript']
    },
    price: 89.99,
    duration: 25,
    lessons: 45,
    students: 1250,
    rating: 4.8,
    reviews: 342,
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
    syllabus: [
      {
        title: 'React Fundamentals',
        description: 'Introduction to React components and JSX',
        duration: 2
      },
      {
        title: 'State and Props',
        description: 'Managing component state and props',
        duration: 3
      },
      {
        title: 'Hooks and Context',
        description: 'Modern React with hooks and context API',
        duration: 4
      }
    ],
    learningObjectives: [
      'Build complete React applications',
      'Understand modern React patterns',
      'Implement state management',
      'Deploy React apps to production'
    ],
    requirements: [
      'Basic JavaScript knowledge',
      'HTML and CSS fundamentals'
    ],
    includes: [
      '25 hours of video content',
      '45 downloadable resources',
      'Certificate of completion',
      'Lifetime access'
    ]
  },
  {
    title: 'Python for Data Science',
    description: 'Master Python programming for data analysis, machine learning, and visualization.',
    category: 'Data Science',
    level: 'Beginner',
    instructor: {
      name: 'Sarah Johnson',
      bio: 'Data Scientist and Python expert with PhD in Computer Science',
      expertise: ['Python', 'Machine Learning', 'Data Analysis', 'Statistics']
    },
    price: 79.99,
    duration: 30,
    lessons: 52,
    students: 2100,
    rating: 4.9,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
    syllabus: [
      {
        title: 'Python Basics',
        description: 'Introduction to Python programming',
        duration: 4
      },
      {
        title: 'Data Manipulation',
        description: 'Working with pandas and numpy',
        duration: 6
      },
      {
        title: 'Data Visualization',
        description: 'Creating charts with matplotlib and seaborn',
        duration: 5
      }
    ],
    learningObjectives: [
      'Write efficient Python code',
      'Analyze and visualize data',
      'Build machine learning models',
      'Work with real-world datasets'
    ],
    requirements: [
      'No programming experience required',
      'Basic computer skills'
    ],
    includes: [
      '30 hours of video content',
      '52 downloadable resources',
      'Real-world projects',
      'Certificate of completion'
    ]
  },
  {
    title: 'UI/UX Design Masterclass',
    description: 'Learn modern design principles and create stunning user interfaces.',
    category: 'Design',
    level: 'Advanced',
    instructor: {
      name: 'Michael Chen',
      bio: 'Senior UI/UX Designer at Google with 10+ years of experience',
      expertise: ['UI Design', 'UX Research', 'Figma', 'Prototyping']
    },
    price: 129.99,
    duration: 20,
    lessons: 38,
    students: 890,
    rating: 4.7,
    reviews: 234,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
    syllabus: [
      {
        title: 'Design Principles',
        description: 'Core principles of good design',
        duration: 3
      },
      {
        title: 'User Research',
        description: 'Conducting effective user research',
        duration: 4
      },
      {
        title: 'Prototyping',
        description: 'Creating interactive prototypes',
        duration: 5
      }
    ],
    learningObjectives: [
      'Design user-centered interfaces',
      'Conduct user research',
      'Create interactive prototypes',
      'Build a design portfolio'
    ],
    requirements: [
      'Basic design software knowledge',
      'Creative mindset'
    ],
    includes: [
      '20 hours of video content',
      '38 downloadable resources',
      'Design templates',
      'Portfolio review'
    ]
  }
];

// Sample users data
const users = [
  {
    name: 'Demo Student',
    email: 'student@demo.com',
    password: 'password',
    userType: 'student',
    phone: '+1-555-0123',
    location: 'New York, USA',
    status: 'Active'
  },
  {
    name: 'Demo Admin',
    email: 'admin@demo.com',
    password: 'admin123',
    userType: 'admin',
    phone: '+1-555-0456',
    location: 'San Francisco, USA',
    status: 'Active'
  }
];

// Import data
const importData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Course.deleteMany();

    // Create users
    const createdUsers = await User.create(users);
    console.log('Users imported');

    // Create courses
    const createdCourses = await Course.create(courses);
    console.log('Courses imported');

    // Enroll demo student in some courses
    const demoStudent = createdUsers.find(user => user.userType === 'student');
    const sampleCourses = createdCourses.slice(0, 2);

    demoStudent.enrolledCourses = sampleCourses.map(course => ({
      courseId: course._id,
      enrolledAt: new Date(),
      progress: Math.floor(Math.random() * 100),
      status: Math.random() > 0.5 ? 'in-progress' : 'completed'
    }));

    demoStudent.totalSpent = sampleCourses.reduce((total, course) => total + course.price, 0);
    await demoStudent.save();

    console.log('Data imported successfully');
    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

// Delete data
const destroyData = async () => {
  try {
    await User.deleteMany();
    await Course.deleteMany();

    console.log('Data destroyed successfully');
    process.exit();
  } catch (error) {
    console.error('Error destroying data:', error);
    process.exit(1);
  }
};

// Run seeder
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
