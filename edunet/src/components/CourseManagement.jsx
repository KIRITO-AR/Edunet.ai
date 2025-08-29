import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, BookOpen, DollarSign, Clock, Award, Users, Loader } from 'lucide-react';
import api from '../services/api';

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [formData, setFormData] = useState({
    course_title: '',
    course_organization: '',
    course_Certificate_type: 'COURSE',
    course_difficulty: 'Beginner',
    category: 'Software',
    course_rating: 4.5,
    course_students_enrolled: '0',
    description: '',
    price: 49.99,
    duration: 20,
    lessons: 10,
    image: '',
    learningObjectives: [''],
    requirements: [''],
    includes: [''],
    status: 'Active'
  });

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      setLoading(true);
      const response = await api.getMyCourses();
      setCourses(response.data.courses || []);
      setError('');
    } catch (err) {
      console.error('Error fetching courses:', err);
      setError('Failed to fetch courses. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  const handleFilesChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(prevFiles => [...prevFiles, ...files]);
  };

  const removeFile = (index) => {
    setSelectedFiles(prevFiles => prevFiles.filter((_, i) => i !== index));
  };

  const handleArrayChange = (arrayName, index, value) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].map((item, i) => 
        i === index ? value : item
      )
    }));
  };

  const addArrayItem = (arrayName) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: [...prev[arrayName], '']
    }));
  };

  const removeArrayItem = (arrayName, index) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].filter((_, i) => i !== index)
    }));
  };

  const resetForm = () => {
    setFormData({
      course_title: '',
      course_organization: '',
      course_Certificate_type: 'COURSE',
      course_difficulty: 'Beginner',
      category: 'Software',
      course_rating: 4.5,
      course_students_enrolled: '0',
      description: '',
      price: 49.99,
      duration: 20,
      lessons: 10,
      image: '',
      learningObjectives: [''],
      requirements: [''],
      includes: [''],
      status: 'Active'
    });
    setShowAddForm(false);
    setEditingCourse(null);
    setSelectedImage(null);
    setSelectedFiles([]);
    setError('');
    setSuccess('');
  };

  const generateCourseId = () => {
    return Math.floor(Math.random() * 10000) + 1000;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError('');
      
      // Filter out empty strings from arrays
      const processedData = {
        ...formData,
        learningObjectives: formData.learningObjectives.filter(obj => obj.trim() !== ''),
        requirements: formData.requirements.filter(req => req.trim() !== ''),
        includes: formData.includes.filter(inc => inc.trim() !== '')
      };

      if (editingCourse) {
        await api.updateCourse(editingCourse._id, processedData);
        setSuccess('Course updated successfully!');
      } else {
        // Add courseId for new courses
        const courseData = {
          ...processedData,
          courseId: generateCourseId()
        };
        
        // Prepare files for upload
        const files = {
          image: selectedImage,
          attachments: selectedFiles
        };
        
        await api.createCourse(courseData, files);
        setSuccess('Course created successfully!');
      }
      
      await fetchMyCourses();
      resetForm();
    } catch (err) {
      console.error('Error saving course:', err);
      setError(err.response?.data?.message || 'Failed to save course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (course) => {
    setFormData({
      course_title: course.course_title || '',
      course_organization: course.course_organization || '',
      course_Certificate_type: course.course_Certificate_type || 'COURSE',
      course_difficulty: course.course_difficulty || 'Beginner',
      category: course.category || 'Software',
      course_rating: course.course_rating || 4.5,
      course_students_enrolled: course.course_students_enrolled || '0',
      description: course.description || '',
      price: course.price || 49.99,
      duration: course.duration || 20,
      lessons: course.lessons || 10,
      image: course.image || '',
      learningObjectives: course.learningObjectives?.length ? course.learningObjectives : [''],
      requirements: course.requirements?.length ? course.requirements : [''],
      includes: course.includes?.length ? course.includes : [''],
      status: course.status || 'Active'
    });
    setEditingCourse(course);
    setShowAddForm(true);
  };

  const handleDelete = async (courseId) => {
    if (!window.confirm('Are you sure you want to delete this course?')) {
      return;
    }

    try {
      setLoading(true);
      await api.deleteCourse(courseId);
      setSuccess('Course deleted successfully!');
      await fetchMyCourses();
    } catch (err) {
      console.error('Error deleting course:', err);
      setError(err.response?.data?.message || 'Failed to delete course. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading && courses.length === 0) {
    return (
      <div className="loading-container">
        <Loader size={48} className="loading-spinner" />
        <p>Loading your courses...</p>
      </div>
    );
  }

  return (
    <div className="course-management">
      <div className="course-management-header">
        <h2>My Courses</h2>
        <button 
          className="add-course-btn"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={20} />
          Add New Course
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {/* Course Form Modal */}
      {showAddForm && (
        <div className="course-form-overlay">
          <div className="course-form">
            <div className="form-header">
              <h3>{editingCourse ? 'Edit Course' : 'Add New Course'}</h3>
              <button className="close-btn" onClick={resetForm}>
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              {/* Basic Information */}
              <div className="form-section">
                <h4>Basic Information</h4>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Course Title *</label>
                    <input
                      type="text"
                      name="course_title"
                      value={formData.course_title}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Organization *</label>
                    <input
                      type="text"
                      name="course_organization"
                      value={formData.course_organization}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Certificate Type *</label>
                    <select
                      name="course_Certificate_type"
                      value={formData.course_Certificate_type}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="COURSE">Course</option>
                      <option value="SPECIALIZATION">Specialization</option>
                      <option value="PROFESSIONAL CERTIFICATE">Professional Certificate</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Difficulty *</label>
                    <select
                      name="course_difficulty"
                      value={formData.course_difficulty}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                      <option value="Mixed">Mixed</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="Hardware">Hardware</option>
                      <option value="Software">Software</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Programming">Programming</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Design">Design</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Business">Business</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Price ($) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Duration (hours) *</label>
                    <input
                      type="number"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      min="1"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Number of Lessons *</label>
                    <input
                      type="number"
                      name="lessons"
                      value={formData.lessons}
                      onChange={handleInputChange}
                      min="1"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Rating (0-5) *</label>
                    <input
                      type="number"
                      name="course_rating"
                      value={formData.course_rating}
                      onChange={handleInputChange}
                      min="0"
                      max="5"
                      step="0.1"
                      required
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="4"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Course Image</label>
                  <div className="file-upload-section">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      id="course-image"
                      className="file-input"
                    />
                    <label htmlFor="course-image" className="file-upload-btn">
                      {selectedImage ? selectedImage.name : 'Choose Image'}
                    </label>
                    {selectedImage && (
                      <div className="image-preview">
                        <img 
                          src={URL.createObjectURL(selectedImage)} 
                          alt="Preview" 
                          className="preview-image"
                        />
                      </div>
                    )}
                  </div>
                  <small>Upload an image file (JPG, PNG, GIF) - Max 50MB</small>
                </div>
                
                <div className="form-group">
                  <label>Course Materials</label>
                  <div className="file-upload-section">
                    <input
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.zip,.rar,.mp4,.avi,.mov"
                      onChange={handleFilesChange}
                      id="course-files"
                      className="file-input"
                    />
                    <label htmlFor="course-files" className="file-upload-btn">
                      Add Files
                    </label>
                    {selectedFiles.length > 0 && (
                      <div className="files-list">
                        {selectedFiles.map((file, index) => (
                          <div key={index} className="file-item">
                            <span className="file-name">{file.name}</span>
                            <span className="file-size">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="remove-file-btn"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <small>Upload course materials (PDF, DOC, PPT, TXT, ZIP, RAR, Video) - Max 50MB each</small>
                </div>
              </div>

              {/* Learning Objectives */}
              <div className="form-section">
                <h4>Learning Objectives</h4>
                {formData.learningObjectives.map((objective, index) => (
                  <div key={index} className="array-item">
                    <input
                      type="text"
                      value={objective}
                      onChange={(e) => handleArrayChange('learningObjectives', index, e.target.value)}
                      placeholder="Learning objective..."
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem('learningObjectives', index)}
                      className="remove-btn"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addArrayItem('learningObjectives')}
                  className="add-item-btn"
                >
                  <Plus size={16} /> Add Objective
                </button>
              </div>

              <div className="form-actions">
                <button type="button" onClick={resetForm} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="save-btn">
                  <Save size={16} />
                  {editingCourse ? 'Update Course' : 'Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Courses Grid */}
      <div className="courses-grid">
        {courses.length === 0 ? (
          <div className="no-courses">
            <BookOpen size={48} />
            <h3>No courses yet</h3>
            <p>Create your first course to get started!</p>
          </div>
        ) : (
          courses.map(course => (
            <div key={course._id} className="course-card">
              <div className="course-image">
                <img 
                  src={course.image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop'} 
                  alt={course.course_title}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop';
                  }}
                />
                <div className="course-status">
                  <span className={`status-badge ${course.status.toLowerCase()}`}>
                    {course.status}
                  </span>
                </div>
              </div>
              
              <div className="course-content">
                <div className="course-category">{course.category || 'Other'}</div>
                <h3>{course.course_title}</h3>
                <p className="course-org">{course.course_organization}</p>
                <p className="course-description">{course.description}</p>
                
                <div className="course-stats">
                  <div className="stat">
                    <DollarSign size={16} />
                    <span>${course.price}</span>
                  </div>
                  <div className="stat">
                    <Clock size={16} />
                    <span>{course.duration}h</span>
                  </div>
                  <div className="stat">
                    <Award size={16} />
                    <span>{course.course_rating}⭐</span>
                  </div>
                  <div className="stat">
                    <Users size={16} />
                    <span>{course.course_students_enrolled}</span>
                  </div>
                </div>
                
                <div className="course-actions">
                  <button 
                    className="edit-btn"
                    onClick={() => handleEdit(course)}
                  >
                    <Edit2 size={16} />
                    Edit
                  </button>
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(course._id)}
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CourseManagement;