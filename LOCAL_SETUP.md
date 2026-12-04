# FoodFlow local setup (Milestone 2)

## 1. Prerequisites
- Node.js 18+ (Node 20+ recommended)
- MongoDB Community Server running locally on `127.0.0.1:27017`
- A Gemini API key from Google AI Studio (optional until testing AI recommendations)

## 2. Backend
From the project root:

```bash
cd backend
npm install
```

A starter `backend/.env` is included in this corrected package. Open it and replace `GEMINI_API_KEY=PASTE_A_NEW_GEMINI_KEY_HERE` with a newly generated key. Replace the JWT secret with a long random value. The package intentionally does not contain your real Gemini key.

Edit `backend/.env`: set a strong `JWT_SECRET`, keep your Gemini key in `GEMINI_API_KEY`, and leave `PORT=5001`. Do not share or commit this file.

Start the backend:

```bash
npm start
```

Expected terminal output includes `MongoDB Connected` and `FoodFlow API running on http://localhost:5001`.

In a second terminal, check the health endpoint:

```bash
curl -i http://localhost:5001/api/health
```

Expected: HTTP 200 and JSON with `"status":"ok"`.

## 3. Seed the campus menu
In another terminal:

```bash
cd backend
npm run seed
```

The seeder inserts/updates the 24 sample menu items across four outlets. It is deliberately non-destructive: it does not delete existing menu items or orders.

Check the menu:

```bash
curl -i http://localhost:5001/api/food
```

Expected: HTTP 200 and a JSON array containing menu records.

## 4. Frontend
In a separate terminal:

```bash
cd frontend
npm install
```

A starter `frontend/.env` is included and points to `http://localhost:5001/api`.

Confirm `frontend/.env` contains:

```env
VITE_API_BASE_URL=http://localhost:5001/api
```

Then run:

```bash
npm run dev
```

Open the localhost URL Vite prints (normally `http://localhost:5173`).

If you change a VITE_ environment variable, stop and restart Vite.

## 5. AI recommendation
Set `GEMINI_API_KEY` in `backend/.env`, restart the backend, sign in as a student, and try a request such as `something spicy` with budget `200`.

The AI endpoint is `POST http://localhost:5001/api/ai/recommendations`. It uses the available MongoDB menu as its source of truth. The backend validates model recommendations against real menu IDs and prices.

## 6. Security
- Never commit `backend/.env` or share screenshots containing the API key.
- Rotate any Gemini key that has been exposed in chat or screenshots.
- Do not publish `.env` files. The `.env.example` files contain placeholders only.
