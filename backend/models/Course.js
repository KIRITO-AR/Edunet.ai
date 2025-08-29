const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  courseId: {
    type: Number,
    required: [true, 'Course ID is required'],
    unique: true
  },
  course_title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true
  },
  course_organization: {
    type: String,
    required: [true, 'Course organization is required'],
    trim: true
  },
  course_Certificate_type: {
    type: String,
    required: [true, 'Certificate type is required'],
    enum: ['COURSE', 'SPECIALIZATION', 'PROFESSIONAL CERTIFICATE']
  },
  course_rating: {
    type: Number,
    required: [true, 'Course rating is required'],
    min: 0,
    max: 5
  },
  course_difficulty: {
    type: String,
    required: [true, 'Course difficulty is required'],
    enum: ['Beginner', 'Intermediate', 'Advanced', 'Mixed']
  },
  category: {
    type: String,
    required: [true, 'Course category is required'],
    enum: ['Hardware', 'Software', 'Web Development', 'Programming', 'Data Science', 'Design', 'Marketing', 'Business', 'Other']
  },
  course_students_enrolled: {
    type: String,
    required: [true, 'Students enrolled is required'],
    trim: true
  },
  // Additional fields for enhanced functionality
  description: {
    type: String,
    default: 'Comprehensive course covering essential topics and skills.'
  },
  price: {
    type: Number,
    default: 49.99,
    min: [0, 'Price cannot be negative']
  },
  duration: {
    type: Number,
    default: 20,
    min: [1, 'Duration must be at least 1 hour']
  },
  lessons: {
    type: Number,
    default: 10,
    min: [1, 'Must have at least 1 lesson']
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop'
  },
  imageFile: {
    filename: String,
    originalName: String,
    size: Number,
    url: String
  },
  attachedFiles: [{
    filename: String,
    originalName: String,
    size: Number,
    mimetype: String,
    url: String
  }],
  syllabus: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    duration: {
      type: Number,
      required: true
    }
  }],
  learningObjectives: [{
    type: String,
    required: true
  }],
  requirements: [{
    type: String
  }],
  includes: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Draft'],
    default: 'Active'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdByName: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

// Virtual for formatted price
courseSchema.virtual('formattedPrice').get(function() {
  return `$${this.price}`;
});

// Virtual for formatted duration
courseSchema.virtual('formattedDuration').get(function() {
  return `${this.duration} hours`;
});

// Virtual for parsed students enrolled (convert "5.3k" to number)
courseSchema.virtual('studentsEnrolledNumber').get(function() {
  const studentsStr = this.course_students_enrolled;
  if (!studentsStr) return 0;
  
  const match = studentsStr.match(/^([\d.]+)([km])?$/i);
  if (!match) return 0;
  
  const number = parseFloat(match[1]);
  const multiplier = match[2]?.toLowerCase();
  
  if (multiplier === 'k') return number * 1000;
  if (multiplier === 'm') return number * 1000000;
  return number;
});

// Virtual for formatted students enrolled
courseSchema.virtual('formattedStudentsEnrolled').get(function() {
  return this.course_students_enrolled;
});

// Ensure virtual fields are serialized
courseSchema.set('toJSON', { virtuals: true });
courseSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Course', courseSchema);
