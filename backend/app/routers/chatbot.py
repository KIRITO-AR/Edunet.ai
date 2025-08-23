from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any
from app.services.chatbot import EduNetChatbot

router = APIRouter()
chatbot = EduNetChatbot()

class ChatRequest(BaseModel):
    query: str
    user_type: str
    course_context: Optional[Dict[str, Any]] = None

@router.post("/chat")
async def chat_endpoint(request: ChatRequest):
    try:
        if request.user_type not in ['student', 'admin']:
            raise HTTPException(status_code=400, detail="Invalid user type")
        
        response = await chatbot.get_response(
            query=request.query,
            course_data=request.course_context
        )
        
        if response["status"] == "error":
            raise HTTPException(status_code=500, detail=response["error"])
        
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/recommendations")
async def get_recommendations(preferences: Dict[str, Any]):
    try:
        recommendations = chatbot.get_course_recommendations(preferences)
        
        if recommendations["status"] == "error":
            raise HTTPException(status_code=500, detail=recommendations["error"])
        
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
