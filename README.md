# MindCare AI — Mental Wellness Screening & Analytics Platform

[![Vite](https://img.shields.io/badge/Frontend-Vite%20%2B%20React%2019-646CFF?logo=vite)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Backend-Express.js%20%2B%20MongoDB-000000?logo=express)](https://expressjs.com/)
[![Flask](https://img.shields.io/badge/ML%20Service-Flask%20%2B%20Scikit--Learn-4051B5?logo=scikit-learn)](https://scikit-learn.org/)
[![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/3D%20Graphics-Three.js%20%2B%20R3F-black?logo=three.js)](https://threejs.org/)

**MindCare AI** is a full-stack mental health screening and analytics web application that utilizes machine learning to predict depression risk based on 12 evidence-informed lifestyle, demographic, and psychological variables.

---

## 🌟 Architecture & Features

### 1. 🧠 Machine Learning Service (`/ml-service`)
- **Port:** `5001`
- **Framework:** Python Flask + Scikit-Learn Pipeline (`model.pkl`)
- **Classifier:** `RandomForestClassifier` with `ColumnTransformer` (categorical one-hot encoding & numeric normalization).
- **Class Labels:**
  - `0`: Low Depression Risk
  - `1`: High Depression Risk
- **12 Analyzed Indicators:**
  - **Demographics:** `age`, `gender` (`female`, `male`)
  - **Digital Habits:** `daily_social_media_hours`, `platform_usage` (`Instagram`, `TikTok`, `Both`), `screen_time_before_sleep`
  - **Physical Health:** `sleep_hours`, `physical_activity` (days/week)
  - **Academic & Social:** `academic_performance` (GPA 0.0–4.0), `social_interaction_level` (`low`, `medium`, `high`)
  - **Psychological Indices:** `stress_level` (1–10), `anxiety_level` (1–10), `addiction_level` (1–10)
- Returns probabilistic confidence distributions and calibrated classification scores.

### 2. ⚡ Backend REST API (`/backend`)
- **Port:** `5000`
- **Stack:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs.
- **Endpoints:**
  - `POST /api/auth/register` — User signup with bcrypt password hashing
  - `POST /api/auth/login` — User authentication returning 7-day JWT
  - `GET /api/auth/me` — Authenticated profile verification
  - `POST /api/assessments` — Submits assessment payload, calls Python ML service, records result to MongoDB
  - `GET /api/assessments` — Retrieves full user screening history with statistics
  - `GET /api/assessments/:id` — Detailed individual assessment breakdown
  - `GET /api/user/profile` — Fetch profile information
  - `PUT /api/user/profile` — Update user profile

### 3. 🎨 Frontend Application (`/frontend`)
- **Port:** `5173`
- **Stack:** React 19, Vite, Tailwind CSS v4, Lucide Icons, Recharts, Three.js & React Three Fiber.
- **Pages & Experience:**
  - **Landing Page (`/`):** Hero section with interactive 3D particle brain visualization, feature breakdown, animated counters, and step guide.
  - **Assessment Flow (`/assessment`):** Multi-step animated questionnaire with range sliders, card selectors, real-time validation, and progress tracking.
  - **Results Page (`/results`):** Radial confidence gauge, personalized wellness recommendations, 3D reactive brain status sphere, and crisis contact links.
  - **Dashboard (`/dashboard`):** Historical trend charts (Confidence, Stress, Sleep over time), risk distribution pie chart, factor radar analysis, profile editor, and full snapshot modal.
  - **About Page (`/about`):** Detailed algorithmic documentation, model architecture breakdown, 24/7 global crisis helplines, and interactive FAQ.
  - **Auth (`/login`, `/signup`):** Token-authenticated sessions with persistent storage and automatic route protection.

---

## 🚀 Quick Start Guide

### Option 1: 1-Click Launch (Windows)
Double-click `start.bat` or run:
```powershell
.\start.ps1
```
This automatically starts:
1. Python ML Service (`http://localhost:5001`)
2. Express Node Backend (`http://localhost:5000`)
3. Vite React Frontend (`http://localhost:5173`)

---

### Option 2: Manual Terminal Execution

#### 1. ML Microservice
```powershell
cd ml-service
.\venv\Scripts\python.exe app.py
```

#### 2. Backend API
```powershell
cd backend
npm install
npm start
```

#### 3. Frontend App
```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🔒 Environment Variables

### Backend (`backend/.env`)
```env
MONGO_URI=mongodb+srv://<username>:<encoded_password>@<cluster>.mongodb.net/mindcare
JWT_SECRET=your_jwt_secret_key
PORT=5000
ML_SERVICE_URL=http://localhost:5001
NODE_ENV=development
```
*(Note: If your MongoDB password contains `#` or special characters, encode them as `%23` in the URI string).*

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000/api
VITE_ML_URL=http://localhost:5001/api
```

---

## ⚠️ Disclaimer

MindCare AI is an **educational and risk awareness screening platform**, **NOT** a medical diagnostic instrument. It is designed to identify lifestyle correlations and recommend positive wellness practices. Anyone experiencing severe distress or crisis should immediately contact licensed professionals or emergency crisis services (e.g., 988 in the US/Canada, 14416 in India, 111 in the UK).
