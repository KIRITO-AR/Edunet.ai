from fastapi import APIRouter
from chatbot import chatbot_router

# Re-export the chatbot router
router = chatbot_router