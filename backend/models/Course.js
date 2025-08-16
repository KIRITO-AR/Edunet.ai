const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Course title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Course description is required']
  },
  category: {
    type: String,
    required: [true, 'Course category is required'],
    enum: ['Programming', 'Design', 'Business', 'Marketing', 'Data Science', 'AI/ML']
  },
  level: {
    type: String,
    required: [true, 'Course level is required'],
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  instructor: {
    name: {
      type: String,
      required: [true, 'Instructor name is required']
    },
    bio: {
      type: String,
      required: [true, 'Instructor bio is required']
    },
    expertise: [{
      type: String
    }]
  },
  price: {
    type: Number,
    required: [true, 'Course price is required'],
    min: [0, 'Price cannot be negative']
  },
  duration: {
    type: Number,
    required: [true, 'Course duration is required'],
    min: [1, 'Duration must be at least 1 hour']
  },
  lessons: {
    type: Number,
    required: [true, 'Number of lessons is required'],
    min: [1, 'Must have at least 1 lesson']
  },
  students: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop'
  },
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

// Ensure virtual fields are serialized
courseSchema.set('toJSON', { virtuals: true });
courseSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Course', courseSchema);
