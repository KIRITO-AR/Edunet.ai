from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any
from chatbot.chatbot import EduNetChatbot

from fastapi import APIRouter

# Create a router instead of an app
router = APIRouter()
chatbot = EduNetChatbot()

class ChatRequest(BaseModel):
    query: str
    user_type: str  # 'student' or 'admin'
    course_context: Optional[Dict[str, Any]] = None

@router.post("/api/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        # Validate user type
        if request.user_type not in ['student', 'admin']:
            raise HTTPException(status_code=400, detail="Invalid user type")
        
        # Get chatbot response
        response = await chatbot.get_response(
            query=request.query,
            course_data=request.course_context
        )
        
        if response["status"] == "error":
            raise HTTPException(status_code=500, detail=response["error"])
        
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/api/course-recommendations")
async def get_recommendations(preferences: Dict[str, Any]):
    try:
        recommendations = chatbot.get_course_recommendations(preferences)
        
        if recommendations["status"] == "error":
            raise HTTPException(status_code=500, detail=recommendations["error"])
        
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
