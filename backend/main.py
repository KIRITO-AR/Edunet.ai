from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from chatbot.routes import router as chatbot_router

app = FastAPI(title="EduNet.ai Chatbot API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include the chatbot routes
app.include_router(chatbot_router, prefix="/chatbot", tags=["chatbot"])

@app.get("/")
async def root():
    return {"message": "EduNet.ai Chatbot API is running!", "status": "active"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "cors": "enabled"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
