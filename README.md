
# 🍽️ FoodFlow – Skip the Queue. Order Smart.

FoodFlow is a **Campus Dining Platform** that lets students browse menus from all campus food outlets, place orders instantly, and track their food in real-time all from their phone.

---

## Table of Contents
- [Introduction](#introduction)
- [Objective](#objective)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Repository Structure](#repository-structure)
- [License](#license)

---

## Introduction

FoodFlow is a full-stack web application designed to simplify campus dining. Students can explore multiple food outlets, add items to cart, place orders, and track order status in real-time. Admins can manage their outlets, menus, and incoming orders through a dedicated portal.

---

## Objective

To eliminate long queues and manual ordering at campus food outlets by providing a seamless digital ordering experience for students and a powerful management dashboard for outlet admins.

---

## Features

### 🎓 Student Portal
- AI-powered food suggestions based on craving, budget and dietary preference (Gemini API; menu-grounded)
- Browse menus from multiple campus food outlets (Snapeats, Southern Stories, Green Nox, and more)
- Add items to cart and place orders instantly
- Real-time order tracking — Preparing → Ready → Out for Delivery
- Student Sign Up / Sign In with secure authentication

### 🛠️ Admin Portal
- Admin Sign In to manage outlet operations
- Manage menu items, categories, and availability
- View and update incoming orders in real-time
- Register new food outlets

### 🏠 Landing Page
- Overview of all campus food outlets
- How It Works section (Browse → Order → Track)
- Quick Access links for Student Login, Admin Login, Register, and Register Outlet

---

## Tech Stack

**Frontend:**
- React 19, React Router DOM
- Vite
- TailwindCSS

**Backend:**
- Google Gemini API (AI menu recommendation endpoint; optional API key)
- Node.js, Express.js
- MongoDB (Mongoose)
- JWT Authentication (jsonwebtoken)
- bcrypt (password hashing)
- Razorpay (payment integration)
- CORS, dotenv

**Database & Auth:**
- MongoDB
- Supabase

---

## AI Food Recommendations setup

The student dashboard includes an AI menu assistant. It sends the student's request and the currently available menu to the backend. The backend validates the response against real menu IDs and uses database prices/outlet names, so generated text cannot introduce arbitrary products or prices.

1. Copy `backend/.env.example` to `backend/.env`.
2. Add a Google AI Studio Gemini API key as `GEMINI_API_KEY` (keep it server-side; never put it in a `VITE_` variable).
3. Optionally set `GEMINI_MODEL`; default is `gemini-2.5-flash`.
4. Restart the backend. The endpoint is `POST /api/ai/recommendations`.
5. For local frontend development, set `VITE_API_BASE_URL=http://localhost:5000/api` in `frontend/.env.local`. The deployed backend URL remains the default if this variable is omitted.

Prompt files are stored in `backend/prompts/v1`, `v2`, `v3` and `final`. The prompt iteration log is `backend/prompts/PROMPT_ITERATION_LOG.md`.

## Tests

Run backend unit tests with `cd backend && npm test`. The tests cover input validation and response parsing. They do not replace live Gemini/API/database end-to-end tests. Run `cd frontend && npm install && npm run build` to build the frontend.

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB instance (local or Atlas)
- Supabase project

### Installation

**Clone the repository:**
```bash
git clone https://github.com/Mahimachandna28/Food-Flow.git
cd Food-Flow
```

**Setup Backend:**
```bash
cd backend
npm install
# Create a .env file with your MongoDB URI, JWT secret, Razorpay keys, Supabase URL & key
npm start
```

**Setup Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## Repository Structure

```
Food-Flow/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── pages/     # Landing, Auth, Student, Admin pages
│   │   ├── components/
│   │   └── main.jsx
│   └── package.json
├── backend/           # Node.js + Express backend
│   ├── server.js
│   ├── routes/
│   ├── models/
│   └── package.json
└── README.md
```

---


---

> Built for scale. Built for speed. Built for the modern campus. 🚀
