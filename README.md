# LinguaAI – AI Powered English Speaking Tutor

## Project Overview

LinguaAI is an AI-powered English speaking practice platform designed to help users improve their communication skills through interactive conversations. The application provides real-time AI feedback, speaking practice, vocabulary improvement, and personalized learning progress tracking.

The platform combines Artificial Intelligence, voice interaction, and secure user management to create an engaging English learning experience.

---

## Features

### 🤖 AI English Speaking Tutor
- Interactive conversations with an AI tutor.
- Provides sentence corrections and suggestions.
- Gives natural and encouraging responses.
- Helps users improve grammar and communication skills.

### 🔐 User Authentication
- Secure login and signup system using Supabase Authentication.
- Protected routes for authenticated users.
- Secure user session management.

### 🎤 Voice-Based Learning
- Voice input support for speaking practice.
- AI voice response for natural conversation experience.
- Helps users practice real-world communication.

### 💬 Conversation History
- Stores previous AI conversations.
- Allows users to review their learning interactions.
- Helps track improvement over time.

### 📊 Progress Tracking
- Displays user learning statistics.
- Tracks conversations, practice activity, and achievements.
- Provides motivation through progress monitoring.

### 📚 Vocabulary Learning
- Helps users build vocabulary.
- Provides a dedicated vocabulary practice section.

### 🏆 Achievements and Badges
- Users can unlock achievements.
- Encourages consistent learning habits.

### ⚙️ User Settings
- Personalized user experience.
- Manage user preferences and account settings.

---

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Router

### Backend
- Node.js
- Express.js

### Artificial Intelligence
- Groq API
- Llama 3.3 70B AI Model

### Database & Authentication
- Supabase

### Development Tools
- Visual Studio Code
- Git & GitHub

---

## System Architecture

User
|
|
Frontend (React.js)
|
|
Backend API (Node.js + Express)
|
|
AI Model (Groq Llama)
|
|
Supabase Database & Authentication



---

## Project Structure
LinguaAI
│
├── frontend
│ ├── src
│ │ ├── components
│ │ ├── pages
│ │ └── config
│ └── package.json
│
├── languaai-backend
│ ├── server.js
│ ├── config
│ └── package.json
│
├── .gitignore
└── README.md


---

## Installation and Setup

### Clone Repository

git clone https://github.com/s240408-maker/LanguaAI.git

## Frontend Setup
Navigate to frontend:cd frontend
Install dependencies:npm install
Run frontend:npm run dev

## Backend Setup
Navigate to backend:cd languaai-backend
Install dependencies:npm install

Create a .env file and add:
GROQ_API_KEY=your_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key

Start backend:node server.js


## Future Enhancements
Advanced AI pronunciation analysis.
More language learning modes.
Personalized AI learning plans.
Mobile application version.
Real-time speaking evaluation.

## Conclusion

LinguaAI provides an interactive AI-based platform for improving English speaking skills. By combining AI conversation, voice interaction, authentication, and progress tracking, it creates a personalized and effective learning environment.
