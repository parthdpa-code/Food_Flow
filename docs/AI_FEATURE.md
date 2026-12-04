# FoodFlow AI menu assistant

## User experience
The student dashboard contains a prompt box, optional rupee budget and optional dietary preference. The user submits the request and can add a recommended menu item directly to the cart.

## Request flow
1. React calls `POST /api/ai/recommendations`.
2. Express validates the request length and budget.
3. The backend loads only `available: true` Food documents.
4. Gemini receives the final system prompt plus the current menu catalog and user preferences.
5. The backend parses JSON and discards any recommendation whose food ID is not in the catalog.
6. Displayed names, outlet names and prices are taken from MongoDB, not trusted from model-generated values.

## Configuration
Set `GEMINI_API_KEY` on the backend only. Never expose it through a `VITE_` variable or commit it. `GEMINI_MODEL` is optional and defaults to `gemini-2.5-flash`. Frontend API base can be set with `VITE_API_BASE_URL`.

## API contract
`POST /api/ai/recommendations`

Request:
```json
{"userRequest":"spicy snacks","budgetINR":150,"dietaryPreference":"Vegetarian"}
```

Success response:
```json
{"message":"...","recommendations":[{"foodId":"...","name":"...","outlet":"...","price":99,"reason":"..."}],"model":"gemini-2.5-flash","promptVersion":"final-v3"}
```

The sample above is a schema illustration, not a recorded live model response.
