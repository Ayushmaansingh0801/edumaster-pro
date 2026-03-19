#!/bin/bash

# Deployment Script for EduTech Platform (PhysicsWallah Clone)

echo "Starting deployment process..."

# 1. Frontend Deployment (Vercel)
echo "Deploying Frontend to Vercel..."
cd frontend
# npm install
# npm run build
# vercel --prod
cd ..

# 2. Backend Deployment (Render)
echo "Deploying Backend to Render..."
cd backend
# pip install -r requirements.txt
# uvicorn app.main:app --host 0.0.0.0 --port 8000
cd ..

# 3. AI Module Deployment
echo "Deploying AI Module..."
cd ai-modules/doubt-solver
# pip install fastapi uvicorn
# uvicorn main:app --host 0.0.0.0 --port 8001
cd ../..

echo "Deployment commands initiated. Check respective platforms for progress."
