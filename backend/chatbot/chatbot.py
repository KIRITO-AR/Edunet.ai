import google.generativeai as genai
import os
from typing import Optional, Dict, Any
from dotenv import load_dotenv

# Load environment variables from multiple possible locations
load_dotenv()  # Current directory
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))  # Backend root
load_dotenv(os.path.join(os.path.dirname(__file__), '..', 'app', '.env'))  # App directory

# Configure Gemini API - check multiple possible environment variable names
api_key = os.getenv('GEMINI_API_KEY') or os.getenv('GOOGLE_API_KEY')
if not api_key:
    raise ValueError("No Gemini API key found. Please set GEMINI_API_KEY or GOOGLE_API_KEY environment variable.")

print(f"Configuring Gemini API with key: {api_key[:10]}...")
genai.configure(api_key=api_key)  # type: ignore

# Try to initialize the model and test it
try:
    model = genai.GenerativeModel('gemini-1.5-flash')  # type: ignore
    print("Gemini model initialized successfully")
except Exception as e:
    print(f"Error initializing Gemini model: {e}")
    # Fallback to gemini-1.5-flash-8b if flash is not available
    try:
        model = genai.GenerativeModel('gemini-1.5-flash-8b')  # type: ignore
        print("Using Gemini 1.5 Flash 8B as fallback")
    except Exception as e2:
        print(f"Error with fallback model: {e2}")
        # Final fallback to gemini-pro if available
        try:
            model = genai.GenerativeModel('gemini-pro')  # type: ignore
            print("Using Gemini Pro as final fallback")
        except Exception as e3:
            print(f"All models failed: {e3}")
            raise ValueError("No available Gemini models found")

class EduNetChatbot:
    def __init__(self):
        self.context = """
        You are EduBot, an educational assistant for EduNet.ai platform. Your role is to:
        1. Help students find appropriate courses
        2. Answer questions about course content
        3. Provide guidance on learning paths
        4. Assist with course-related technical issues
        5. Help administrators with course management

        You must:
        - Only answer questions related to education and courses
        - Decline to answer questions unrelated to education
        - Be concise and professional
        - Provide course-specific recommendations when possible
        - Maintain educational focus
        """
        
    def is_education_related(self, query):
        # Keywords related to education and courses
        edu_keywords = [
            'course', 'learn', 'study', 'education', 'class', 'lecture',
            'assignment', 'exam', 'quiz', 'student', 'teacher', 'professor',
            'curriculum', 'lesson', 'tutorial', 'module', 'certificate',
            'degree', 'program', 'skill', 'knowledge', 'training',
            'enrollment', 'academic', 'learning', 'teaching', 'mentor',
            'assessment', 'grade', 'material', 'resource', 'edunet'
        ]
        
        query_lower = query.lower()
        return any(keyword in query_lower for keyword in edu_keywords)

    async def get_response(self, query: str, course_data: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        if not self.is_education_related(query):
            return {
                "response": "I can only assist with education and course-related questions. Please ask something related to courses, learning, or educational content.",
                "status": "restricted"
            }
        
        try:
            # Add course context if available
            prompt = self.context
            if course_data:
                prompt += f"\nCurrent course context: {course_data}"
            
            sanitized_query = query.replace("\n", " ")
            prompt += f"\nUser query: {sanitized_query}"
            
            # Generate response using Gemini
            response = model.generate_content(prompt)
            
            return {
                "response": response.text,
                "status": "success"
            }
        except Exception as e:
            return {
                "response": "Sorry, I encountered an error processing your request.",
                "status": "error",
                "error": str(e)
            }

    def get_course_recommendations(self, user_preferences: Dict[str, Any]) -> Dict[str, Any]:
        try:
            prompt = f"""
            Based on the following user preferences, suggest relevant courses:
            {user_preferences}
            
            Provide recommendations in the following format:
            1. Course Name - Brief description
            2. Course Name - Brief description
            3. Course Name - Brief description
            
            Keep suggestions focused on available courses and learning paths.
            """
            
            response = model.generate_content(prompt)
            return {
                "recommendations": response.text,
                "status": "success"
            }
        except Exception as e:
            return {
                "recommendations": [],
                "status": "error",
                "error": str(e)
            }
