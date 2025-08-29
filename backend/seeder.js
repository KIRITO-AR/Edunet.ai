const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const Course = require('./models/Course');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/edunet')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Function to determine category based on course title and organization
function determineCategory(title, organization) {
  const titleLower = title.toLowerCase();
  const orgLower = organization.toLowerCase();
  
  // Hardware-related keywords
  if (titleLower.includes('hardware') || titleLower.includes('electronic') || 
      titleLower.includes('circuit') || titleLower.includes('arduino') || 
      titleLower.includes('raspberry pi') || titleLower.includes('iot') ||
      titleLower.includes('embedded') || titleLower.includes('robotics') ||
      titleLower.includes('microcontroller') || titleLower.includes('fpga')) {
    return 'Hardware';
  }
  
  // Software-related keywords
  if (titleLower.includes('software') || titleLower.includes('programming') || 
      titleLower.includes('development') || titleLower.includes('coding') || 
      titleLower.includes('python') || titleLower.includes('java') || 
      titleLower.includes('javascript') || titleLower.includes('react') ||
      titleLower.includes('node') || titleLower.includes('angular') ||
      titleLower.includes('vue') || titleLower.includes('database') ||
      titleLower.includes('sql') || titleLower.includes('mongodb') ||
      titleLower.includes('api') || titleLower.includes('backend') ||
      titleLower.includes('frontend') || titleLower.includes('mobile app') ||
      titleLower.includes('android') || titleLower.includes('ios') ||
      titleLower.includes('swift') || titleLower.includes('kotlin') ||
      titleLower.includes('algorithm') || titleLower.includes('data structure')) {
    return 'Software';
  }
  
  // Web Development
  if (titleLower.includes('web') || titleLower.includes('html') || 
      titleLower.includes('css') || titleLower.includes('bootstrap') ||
      titleLower.includes('responsive') || titleLower.includes('website')) {
    return 'Web Development';
  }
  
  // Data Science
  if (titleLower.includes('data') || titleLower.includes('analytics') || 
      titleLower.includes('machine learning') || titleLower.includes('ai') ||
      titleLower.includes('artificial intelligence') || titleLower.includes('statistics') ||
      titleLower.includes('visualization') || titleLower.includes('big data')) {
    return 'Data Science';
  }
  
  // Design
  if (titleLower.includes('design') || titleLower.includes('ui') || 
      titleLower.includes('ux') || titleLower.includes('graphic') ||
      titleLower.includes('photoshop') || titleLower.includes('illustrator') ||
      titleLower.includes('figma') || titleLower.includes('sketch')) {
    return 'Design';
  }
  
  // Marketing
  if (titleLower.includes('marketing') || titleLower.includes('seo') || 
      titleLower.includes('advertising') || titleLower.includes('social media') ||
      titleLower.includes('digital marketing') || titleLower.includes('content marketing')) {
    return 'Marketing';
  }
  
  // Business
  if (titleLower.includes('business') || titleLower.includes('management') || 
      titleLower.includes('leadership') || titleLower.includes('finance') ||
      titleLower.includes('accounting') || titleLower.includes('entrepreneurship')) {
    return 'Business';
  }
  
  // Default to Software if it's tech-related, otherwise Other
  if (titleLower.includes('computer') || titleLower.includes('technology') ||
      titleLower.includes('tech') || titleLower.includes('digital')) {
    return 'Software';
  }
  
  return 'Other';
}

// Function to parse CSV and seed database
async function seedCourses() {
  try {
    // Clear existing courses
    await Course.deleteMany({});
    console.log('Cleared existing courses');

    const courses = [];
    const csvPath = path.join(__dirname, '../edunet/src/assets/coursea_data.csv');

    // Read CSV file
    return new Promise((resolve, reject) => {
      fs.createReadStream(csvPath)
        .pipe(csv())
        .on('data', (row) => {
          // Skip empty rows
          if (!row.course_title || !row.course_organization) return;

          const course = {
            courseId: parseInt(row['']) || Math.floor(Math.random() * 10000),
            course_title: row.course_title,
            course_organization: row.course_organization,
            course_Certificate_type: row.course_Certificate_type,
            course_rating: parseFloat(row.course_rating) || 0,
            course_difficulty: row.course_difficulty,
            course_students_enrolled: row.course_students_enrolled,
            category: determineCategory(row.course_title, row.course_organization),
            description: `Comprehensive ${row.course_title.toLowerCase()} course offered by ${row.course_organization}. This ${row.course_Certificate_type.toLowerCase()} is designed for ${row.course_difficulty.toLowerCase()} level students.`,
            price: Math.floor(Math.random() * 100) + 29.99, // Random price between $29.99 and $129.99
            duration: Math.floor(Math.random() * 40) + 10, // Random duration between 10 and 50 hours
            lessons: Math.floor(Math.random() * 20) + 5, // Random lessons between 5 and 25
            image: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop&${Math.random()}`, // Random image
    syllabus: [
      {
                title: 'Introduction',
                description: 'Overview of the course and learning objectives',
        duration: 2
      },
      {
                title: 'Core Concepts',
                description: 'Fundamental principles and key concepts',
                duration: 8
              },
              {
                title: 'Practical Applications',
                description: 'Real-world applications and case studies',
                duration: 6
              },
              {
                title: 'Final Project',
                description: 'Capstone project to demonstrate skills',
        duration: 4
      }
    ],
    learningObjectives: [
              'Understand fundamental concepts and principles',
              'Apply knowledge to real-world scenarios',
              'Develop practical skills and competencies',
              'Complete hands-on projects and assignments'
    ],
    requirements: [
              'Basic computer skills',
              'Internet connection',
              'Willingness to learn and practice'
    ],
    includes: [
              'Video lectures',
              'Downloadable resources',
      'Certificate of completion',
      'Lifetime access'
    ],
            createdBy: new mongoose.Types.ObjectId(),
            createdByName: 'System Admin'
          };

          courses.push(course);
        })
        .on('end', async () => {
          try {
            // Insert all courses
            const result = await Course.insertMany(courses);
            console.log(`Successfully seeded ${result.length} courses`);
            resolve();
          } catch (error) {
            console.error('Error inserting courses:', error);
            reject(error);
          }
        })
        .on('error', (error) => {
          console.error('Error reading CSV:', error);
          reject(error);
        });
    });

  } catch (error) {
    console.error('Seeding error:', error);
    throw error;
  }
}

// Run seeder
async function runSeeder() {
  try {
    await seedCourses();
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

// Run if this file is executed directly
if (require.main === module) {
  runSeeder();
}

module.exports = { seedCourses };
