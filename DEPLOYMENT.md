# EduMaster Pro Deployment Guide 🚀

This guide explains how to move your project from local to live production so anyone can use it.

## 1. Database: MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com](https://www.mongodb.com/cloud/atlas).
2. Create a new Cluster and get your **Connection String**.
3. It should look like: `mongodb+srv://<user>:<password>@cluster0.mongodb.net/...`

## 2. Backend Hosting: Render.com
1. Push your code to a GitHub repository.
2. Connect Render to your GitHub.
3. Create a **Web Service** for the backend.
4. Add these Environment Variables in Render:
   - `MONGODB_URL`: Your Atlas connection string.
   - `JWT_SECRET`: Any random long string.
   - `FRONTEND_URL`: The URL you get after deploying frontend (e.g., `https://edumaster.vercel.app`).

## 3. AI Service Hosting: Render.com
1. Create another **Web Service** for the AI module.
2. Set the `Root Directory` to `ai-modules/doubt-solver`.

## 4. Frontend Hosting: Vercel.com
1. Connect Vercel to your GitHub.
2. Add these Environment Variables in Vercel:
   - `VITE_API_URL`: Your live backend URL from Render.
   - `VITE_AI_URL`: Your live AI service URL from Render.

## 5. Mobile App (Auto-Updates)
1. Open `frontend/capacitor.config.json`.
2. Update the `server.url` to your live Vercel URL.
3. Run `npm run app:build` in the main folder.
4. Generate a new APK from Android Studio.

**Now, whenever you change the code and push to GitHub, the app will update automatically for all users!**
