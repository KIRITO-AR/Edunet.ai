import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Search, BookOpen, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Blog = () => {
  const { userType } = useAuth();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock FAQ data - in a real application, this would come from an API
  const faqs = [
    {
      id: 1,
      question: "How do I enroll in a course?",
      answer: "To enroll in a course, browse the course catalog on your dashboard, click on the course you're interested in, and click the 'Enroll Now' button. You'll be redirected to a payment page to complete your enrollment.",
      category: "enrollment",
      author: "Admin Team",
      date: "2024-01-15"
    },
    {
      id: 2,
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards including Visa, MasterCard, and American Express. We also support PayPal and bank transfers. All payments are securely processed through our payment partner.",
      category: "payment",
      author: "Admin Team",
      date: "2024-01-10"
    },
    {
      id: 3,
      question: "How can I track my progress?",
      answer: "Once enrolled in a course, you can track your progress through the course dashboard. Each course page shows your completion percentage, completed lessons, and upcoming assignments.",
      category: "progress",
      author: "Admin Team",
      date: "2024-01-12"
    },
    {
      id: 4,
      question: "Can I get a refund if I'm not satisfied?",
      answer: "Yes, we offer a 30-day money-back guarantee on all courses. If you're not satisfied with a course, contact our support team within 30 days of purchase for a full refund.",
      category: "payment",
      author: "Admin Team",
      date: "2024-01-08"
    },
    {
      id: 5,
      question: "How do I access course materials?",
      answer: "All course materials are available in the course dashboard after enrollment. You'll find videos, documents, quizzes, and assignments organized by module for easy access.",
      category: "course-content",
      author: "Admin Team",
      date: "2024-01-14"
    },
    {
      id: 6,
      question: "How do I contact an instructor?",
      answer: "Each course has a discussion forum where you can ask questions and interact with instructors and other students. You can also use the messaging system to send a direct message to your instructor.",
      category: "communication",
      author: "Admin Team",
      date: "2024-01-11"
    },
    {
      id: 7,
      question: "Are certificates provided upon completion?",
      answer: "Yes, upon successfully completing a course, you'll receive a certificate of completion that you can download and share on your LinkedIn profile or with employers.",
      category: "certificates",
      author: "Admin Team",
      date: "2024-01-09"
    },
    {
      id: 8,
      question: "How do I reset my password?",
      answer: "To reset your password, go to the login page and click on 'Forgot Password'. Enter your email address, and you'll receive instructions to reset your password.",
      category: "account",
      author: "Admin Team",
      date: "2024-01-07"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Topics' },
    { id: 'enrollment', name: 'Enrollment' },
    { id: 'payment', name: 'Payment' },
    { id: 'progress', name: 'Progress Tracking' },
    { id: 'course-content', name: 'Course Content' },
    { id: 'communication', name: 'Communication' },
    { id: 'certificates', name: 'Certificates' },
    { id: 'account', name: 'Account Management' }
  ];

  // Filter FAQs based on category and search term
  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle back navigation with fallback
  const handleBack = () => {
    // Check if there's history to go back to
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      // Fallback to dashboard for students or admin panel for admins
      navigate(userType === 'admin' ? '/admin' : '/dashboard');
    }
  };

  return (
    <div className="blog-container">
      <div className="blog-header">
        <div className="header-icon">
          <BookOpen size={48} />
        </div>
        <div className="header-navigation">
          <button className="back-button" onClick={handleBack}>
            <ArrowLeft size={20} />
            Back
          </button>
        </div>
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about using EduNet.ai</p>
      </div>

      <div className="blog-content">
        {/* Search Bar */}
        <div className="search-container">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="blog-layout">
          {/* Category Filter - Left Column */}
          <div className="category-column">
            <div className="category-filter">
              <h3>Filter by Category:</h3>
              <div className="category-buttons">
                {categories.map(category => (
                  <button
                    key={category.id}
                    className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* FAQ List - Right Column */}
          <div className="faq-column">
            <div className="faq-list">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map(faq => (
                  <div key={faq.id} className="faq-item">
                    <h3 className="faq-question">{faq.question}</h3>
                    <p className="faq-answer">{faq.answer}</p>
                    <div className="faq-meta">
                      <span className="faq-category">{categories.find(c => c.id === faq.category)?.name}</span>
                      <span className="faq-date">{new Date(faq.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-results">
                  <p>No FAQs found matching your search criteria.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;