from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.routes import auth, users, courses, lectures, doubts, tests, ai, admin, forum
from backend.app.core.config import settings

app = FastAPI(title=settings.PROJECT_NAME)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "*"], # Allow local and hosted frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(users.router, prefix="/users", tags=["Users"])
app.include_router(courses.router, prefix="/courses", tags=["Courses"])
app.include_router(lectures.router, prefix="/lectures", tags=["Lectures"])
app.include_router(doubts.router, prefix="/doubts", tags=["Doubts"])
app.include_router(tests.router, prefix="/tests", tags=["Tests"])
app.include_router(ai.router, prefix="/ai", tags=["AI"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])
app.include_router(forum.router, prefix="/forum", tags=["Forum"])

@app.get("/")
async def root():
    return {"message": "Welcome to EduTech Platform API"}
