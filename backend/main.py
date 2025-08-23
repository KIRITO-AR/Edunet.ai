from fastapi import FastAPI
from chatbot.routes import app as chatbot_routerom fastapi import FastAPI
from .chatbot.routes import app as chatbot_router

app = FastAPI(title="EduNet.ai Chatbot API")

# Include the chatbot routes
app.include_router(chatbot_router, prefix="/chatbot", tags=["chatbot"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
