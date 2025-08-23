from fastapi import FastAPI
from app.routers import chatbot_router

app = FastAPI(title="EduNet.ai Chatbot API")
app.include_router(chatbot_router, prefix="/chatbot", tags=["chatbot"])
