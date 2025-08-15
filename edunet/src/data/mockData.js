// Mock data for courses
export const courses = [
  {
    id: 1,
    title: "Introduction to React",
    description: "Learn the fundamentals of React including components, state, and props. Perfect for beginners looking to start their journey in modern web development.",
    instructor: "Sarah Johnson",
    duration: "8 weeks",
    level: "Beginner",
    price: 299,
    category: "Web Development",
    image: "https://via.placeholder.com/300x200?text=React+Course",
    totalStudents: 1245,
    rating: 4.8,
    syllabus: [
      "Introduction to React and JSX",
      "Components and Props",
      "State and Event Handling",
      "Hooks (useState, useEffect)",
      "Routing with React Router",
      "State Management",
      "Building Real Projects",
      "Deployment and Best Practices"
    ]
  },
  {
    id: 2,
    title: "Advanced JavaScript",
    description: "Master advanced JavaScript concepts including async programming, closures, prototypes, and modern ES6+ features.",
    instructor: "Michael Chen",
    duration: "10 weeks",
    level: "Advanced",
    price: 399,
    category: "Programming",
    image: "https://via.placeholder.com/300x200?text=JavaScript+Course",
    totalStudents: 892,
    rating: 4.9,
    syllabus: [
      "Advanced Functions and Closures",
      "Prototypes and Inheritance",
      "Async Programming (Promises, Async/Await)",
      "ES6+ Features",
      "Module Systems",
      "Error Handling",
      "Performance Optimization",
      "Testing and Debugging"
    ]
  },
  {
    id: 3,
    title: "Python for Data Science",
    description: "Comprehensive course covering Python programming for data analysis, visualization, and machine learning applications.",
    instructor: "Dr. Lisa Rodriguez",
    duration: "12 weeks",
    level: "Intermediate",
    price: 449,
    category: "Data Science",
    image: "https://via.placeholder.com/300x200?text=Python+Data+Science",
    totalStudents: 2156,
    rating: 4.7,
    syllabus: [
      "Python Fundamentals",
      "NumPy and Pandas",
      "Data Visualization with Matplotlib",
      "Statistical Analysis",
      "Machine Learning Basics",
      "Data Cleaning and Preprocessing",
      "Real-world Projects",
      "Portfolio Development"
    ]
  },
  {
    id: 4,
    title: "UI/UX Design Fundamentals",
    description: "Learn the principles of user interface and user experience design. Create beautiful and functional designs that users love.",
    instructor: "Alex Thompson",
    duration: "6 weeks",
    level: "Beginner",
    price: 249,
    category: "Design",
    image: "https://via.placeholder.com/300x200?text=UI+UX+Design",
    totalStudents: 678,
    rating: 4.6,
    syllabus: [
      "Design Principles and Theory",
      "User Research and Personas",
      "Wireframing and Prototyping",
      "Visual Design and Typography",
      "Color Theory and Branding",
      "Usability Testing",
      "Design Tools (Figma, Adobe XD)",
      "Portfolio Creation"
    ]
  },
  {
    id: 5,
    title: "Full Stack Web Development",
    description: "Complete web development course covering both frontend and backend technologies including React, Node.js, and databases.",
    instructor: "David Wilson",
    duration: "16 weeks",
    level: "Intermediate",
    price: 599,
    category: "Web Development",
    image: "https://via.placeholder.com/300x200?text=Full+Stack+Course",
    totalStudents: 1432,
    rating: 4.8,
    syllabus: [
      "HTML, CSS, and JavaScript",
      "React Frontend Development",
      "Node.js and Express",
      "Database Design (MongoDB/PostgreSQL)",
      "RESTful APIs",
      "Authentication and Security",
      "Deployment and DevOps",
      "Capstone Project"
    ]
  },
  {
    id: 6,
    title: "Digital Marketing Mastery",
    description: "Master digital marketing strategies including SEO, social media marketing, content marketing, and analytics.",
    instructor: "Emma Davis",
    duration: "8 weeks",
    level: "Beginner",
    price: 199,
    category: "Marketing",
    image: "https://via.placeholder.com/300x200?text=Digital+Marketing",
    totalStudents: 956,
    rating: 4.5,
    syllabus: [
      "Digital Marketing Fundamentals",
      "Search Engine Optimization (SEO)",
      "Social Media Marketing",
      "Content Marketing Strategy",
      "Email Marketing",
      "Google Ads and PPC",
      "Analytics and Reporting",
      "Campaign Management"
    ]
  }
];

// Mock data for students (expanded)
export const students = [
  {
    id: 1,
    name: "John Smith",
    email: "student@demo.com",
    studentId: "STU001",
    location: "New York, USA",
    phone: "+1-555-0123",
    dateJoined: "2024-01-15",
    enrolledCourses: [1, 3],
    completedCourses: [],
    totalSpent: 748,
    status: "Active"
  },
  {
    id: 2,
    name: "Jane Doe",
    email: "jane@demo.com",
    studentId: "STU002",
    location: "California, USA",
    phone: "+1-555-0124",
    dateJoined: "2024-02-20",
    enrolledCourses: [2],
    completedCourses: [1],
    totalSpent: 698,
    status: "Active"
  },
  {
    id: 3,
    name: "Ahmed Hassan",
    email: "ahmed@demo.com",
    studentId: "STU003",
    location: "Cairo, Egypt",
    phone: "+20-123-456-789",
    dateJoined: "2024-01-10",
    enrolledCourses: [4, 5],
    completedCourses: [6],
    totalSpent: 1048,
    status: "Active"
  },
  {
    id: 4,
    name: "Maria Garcia",
    email: "maria@demo.com",
    studentId: "STU004",
    location: "Madrid, Spain",
    phone: "+34-123-456-789",
    dateJoined: "2024-03-05",
    enrolledCourses: [1, 6],
    completedCourses: [],
    totalSpent: 498,
    status: "Active"
  },
  {
    id: 5,
    name: "Li Wei",
    email: "li@demo.com",
    studentId: "STU005",
    location: "Beijing, China",
    phone: "+86-123-456-789",
    dateJoined: "2024-02-14",
    enrolledCourses: [2, 3],
    completedCourses: [4],
    totalSpent: 1097,
    status: "Active"
  },
  {
    id: 6,
    name: "Priya Patel",
    email: "priya@demo.com",
    studentId: "STU006",
    location: "Mumbai, India",
    phone: "+91-123-456-789",
    dateJoined: "2024-01-28",
    enrolledCourses: [3, 5],
    completedCourses: [1, 2],
    totalSpent: 1346,
    status: "Active"
  },
  {
    id: 7,
    name: "Roberto Silva",
    email: "roberto@demo.com",
    studentId: "STU007",
    location: "São Paulo, Brazil",
    phone: "+55-123-456-789",
    dateJoined: "2024-03-12",
    enrolledCourses: [6],
    completedCourses: [],
    totalSpent: 199,
    status: "Active"
  },
  {
    id: 8,
    name: "Emma Johnson",
    email: "emma@demo.com",
    studentId: "STU008",
    location: "London, UK",
    phone: "+44-123-456-789",
    dateJoined: "2024-02-08",
    enrolledCourses: [1, 4, 5],
    completedCourses: [6],
    totalSpent: 1347,
    status: "Active"
  }
];

// Mock enrollment data
export const enrollments = [
  { id: 1, studentId: 1, courseId: 1, enrollmentDate: "2024-01-20", status: "In Progress", progress: 65 },
  { id: 2, studentId: 1, courseId: 3, enrollmentDate: "2024-02-15", status: "In Progress", progress: 30 },
  { id: 3, studentId: 2, courseId: 2, enrollmentDate: "2024-02-25", status: "In Progress", progress: 80 },
  { id: 4, studentId: 2, courseId: 1, enrollmentDate: "2024-01-10", status: "Completed", progress: 100 },
  { id: 5, studentId: 3, courseId: 4, enrollmentDate: "2024-01-15", status: "In Progress", progress: 45 },
  { id: 6, studentId: 3, courseId: 5, enrollmentDate: "2024-03-01", status: "In Progress", progress: 20 },
  { id: 7, studentId: 3, courseId: 6, enrollmentDate: "2023-12-15", status: "Completed", progress: 100 },
  { id: 8, studentId: 4, courseId: 1, enrollmentDate: "2024-03-10", status: "In Progress", progress: 55 },
  { id: 9, studentId: 4, courseId: 6, enrollmentDate: "2024-03-08", status: "In Progress", progress: 25 },
  { id: 10, studentId: 5, courseId: 2, enrollmentDate: "2024-02-20", status: "In Progress", progress: 70 },
  { id: 11, studentId: 5, courseId: 3, enrollmentDate: "2024-03-05", status: "In Progress", progress: 40 },
  { id: 12, studentId: 5, courseId: 4, enrollmentDate: "2024-01-30", status: "Completed", progress: 100 },
  { id: 13, studentId: 6, courseId: 3, enrollmentDate: "2024-02-05", status: "In Progress", progress: 85 },
  { id: 14, studentId: 6, courseId: 5, enrollmentDate: "2024-03-15", status: "In Progress", progress: 15 },
  { id: 15, studentId: 6, courseId: 1, enrollmentDate: "2024-01-28", status: "Completed", progress: 100 },
  { id: 16, studentId: 6, courseId: 2, enrollmentDate: "2024-02-10", status: "Completed", progress: 100 },
  { id: 17, studentId: 7, courseId: 6, enrollmentDate: "2024-03-12", status: "In Progress", progress: 10 },
  { id: 18, studentId: 8, courseId: 1, enrollmentDate: "2024-02-15", status: "In Progress", progress: 75 },
  { id: 19, studentId: 8, courseId: 4, enrollmentDate: "2024-02-20", status: "In Progress", progress: 60 },
  { id: 20, studentId: 8, courseId: 5, enrollmentDate: "2024-03-01", status: "In Progress", progress: 35 },
  { id: 21, studentId: 8, courseId: 6, enrollmentDate: "2024-02-08", status: "Completed", progress: 100 }
];

// Helper functions to get related data
export const getEnrolledStudents = (courseId) => {
  const courseEnrollments = enrollments.filter(e => e.courseId === courseId);
  return courseEnrollments.map(enrollment => {
    const student = students.find(s => s.id === enrollment.studentId);
    return {
      ...student,
      enrollmentDate: enrollment.enrollmentDate,
      progress: enrollment.progress,
      status: enrollment.status
    };
  });
};

export const getStudentCourses = (studentId) => {
  const studentEnrollments = enrollments.filter(e => e.studentId === studentId);
  return studentEnrollments.map(enrollment => {
    const course = courses.find(c => c.id === enrollment.courseId);
    return {
      ...course,
      enrollmentDate: enrollment.enrollmentDate,
      progress: enrollment.progress,
      status: enrollment.status
    };
  });
};

export const getStudentsByLocation = () => {
  const locationStats = {};
  students.forEach(student => {
    const country = student.location.split(', ').pop();
    locationStats[country] = (locationStats[country] || 0) + 1;
  });
  return locationStats;
};

export const getCoursesByCategory = () => {
  const categoryStats = {};
  courses.forEach(course => {
    categoryStats[course.category] = (categoryStats[course.category] || 0) + 1;
  });
  return categoryStats;
};
