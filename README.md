# Student Course Registration System

A full-stack web-based Student Course Registration System built with React, Vite, and Vercel API routes.

## Features

- Professional responsive frontend interface
- Course registration form
- Text fields, dropdown menus, radio buttons, checkboxes, textarea, and submit button
- Backend API endpoints using Vercel serverless functions
- Form submission handling
- Registration data processing
- Course list API
- Admin-style registration list on the frontend

## API Endpoints

- `GET /api/health` checks backend status
- `GET /api/courses` returns available courses
- `POST /api/register` submits a registration
- `GET /api/registrations` returns submitted registrations during current server runtime

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Deploy to Vercel

1. Upload this project to GitHub.
2. Go to Vercel.
3. Click Add New Project.
4. Import the GitHub repository.
5. Keep the default Vite settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click Deploy.
7. Submit the final Vercel public link.

## Important Note

This project uses Vercel serverless API functions for backend logic. For simple university submission and demonstration, registrations are stored in memory during server runtime. For a production system, connect the backend to a database such as Supabase, Firebase, MongoDB, or PostgreSQL.
