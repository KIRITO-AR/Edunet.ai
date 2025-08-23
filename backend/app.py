import os
import sys

# Add the backend directory to Python path
backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, backend_dir)

from fastapi import FastAPI
from chatbot import chatbot_router

app = FastAPI(title="EduNet.ai Chatbot API")

# Include the chatbot routes
app.include_router(chatbot_router, prefix="/chatbot", tags=["chatbot"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)
