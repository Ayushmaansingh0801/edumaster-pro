# EduTech Platform - PhysicsWallah Clone

A full-stack, production-ready edtech application inspired by PhysicsWallah (PW). Built with React.js, FastAPI, and MongoDB.

## Features

### Role-Based Access Control (RBAC)
- **Student**: View courses, watch lectures, ask AI-powered doubts, attempt tests, view leaderboard.
- **Teacher**: Create courses, upload lectures, answer doubts, view analytics.
- **Admin**: Platform-wide dashboard, manage users, manage courses, revenue analytics.

### AI Doubt Solver
- Integrated AI microservice for instant doubt resolution.
- Students can ask questions and receive AI-generated explanations.
- Option to save doubts to history for future reference.

## Tech Stack

### Frontend
- **React.js (Vite)**: High-performance frontend framework.
- **Tailwind CSS**: Modern utility-first CSS for responsive design.
- **Redux Toolkit**: Centralized state management for auth and courses.
- **React Router DOM**: Dynamic role-based routing.
- **Lucide React**: Beautiful icons.
- **Recharts**: Data visualization for analytics.

### Backend
- **Python FastAPI**: Modern, fast (high-performance) web framework.
- **MongoDB (Motor async)**: High-performance, asynchronous NoSQL database.
- **JWT Authentication**: Secure, token-based authentication.
- **Pydantic**: Robust data validation and settings management.

### AI Module
- **Python Microservice**: Dedicated FastAPI service for AI-based doubt solving.

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB (Local or Atlas)

### Backend Setup
1. `cd backend`
2. `pip install -r requirements.txt`
3. Create a `.env` file with `MONGODB_URL` and `JWT_SECRET`.
4. `uvicorn app.main:app --reload`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`

### AI Module Setup
1. `cd ai-modules/doubt-solver`
2. `pip install fastapi uvicorn pydantic`
3. `uvicorn main:app --port 8001 --reload`

## Deployment
- **Frontend**: Deploy to Vercel (connect GitHub repo).
- **Backend**: Deploy to Render (configure Python environment).
- **Database**: Use MongoDB Atlas.

## License
MIT
