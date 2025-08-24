const CHATBOT_API_BASE_URL = 'http://localhost:8000/chatbot';

// Helper function to handle chatbot API responses
const handleChatbotResponse = async (response) => {
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.detail || 'Something went wrong with the chatbot');
  }
  
  return data;
};

// Chatbot API calls
export const chatbotAPI = {
  // Send chat message
  sendMessage: async (query, userType = 'student', courseContext = null) => {
    const url = `${CHATBOT_API_BASE_URL}/api/chat`;
    console.log('Sending chatbot request to:', url);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        user_type: userType,
        course_context: courseContext
      }),
    });
    
    console.log('Chatbot response status:', response.status);
    return handleChatbotResponse(response);
  },

  // Get course recommendations
  getCourseRecommendations: async (preferences) => {
    const response = await fetch(`${CHATBOT_API_BASE_URL}/api/course-recommendations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(preferences),
    });
    return handleChatbotResponse(response);
  },
};