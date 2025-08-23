import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini API
genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
model = genai.GenerativeModel('gemini-pro')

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

    async def get_response(self, query, course_data=None):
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
            
            prompt += f"\nUser query: {query}"
            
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

    def get_course_recommendations(self, user_preferences):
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
