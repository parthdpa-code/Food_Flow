# FoodFlow — Start Here

This package includes starter local environment files so you do not hit the missing `MONGO_URI` error again.

## Before starting
1. Open `backend/.env`.
2. Replace `GEMINI_API_KEY=PASTE_A_NEW_GEMINI_KEY_HERE` with a newly generated Gemini key.
3. Change `JWT_SECRET` to a long random secret.
4. Do not share screenshots containing `.env`; never commit `.env` to GitHub.

## Install dependencies (one-time)
Terminal 1:
```bash
cd backend
npm install
```

Terminal 2:
```bash
cd frontend
npm install
```

## Start the app
Terminal 1 (backend):
```bash
cd backend
npm start
```
Expected: MongoDB Connected and FoodFlow API running on port 5001.

Terminal 2 (seed menu; run once in another terminal):
```bash
cd backend
npm run seed
```
The seeder safely upserts the sample menu records; it does not delete existing orders.

Terminal 3 (frontend):
```bash
cd frontend
npm run dev
```

Open the Vite URL printed in the frontend terminal (usually http://localhost:5173).

## Verify
- API health: http://localhost:5001/api/health
- Menu API: http://localhost:5001/api/food
- Website: http://localhost:5173

If MongoDB connection fails, start your local MongoDB service first. The local URI is:
`mongodb://127.0.0.1:27017/foodflow`

If AI requests return a configuration error, check that the new Gemini key is in `backend/.env`, then restart the backend.
