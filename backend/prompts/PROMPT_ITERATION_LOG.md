# FoodFlow AI prompt iteration log

Feature: menu-grounded campus food recommendations. Model integration: Google Gemini API (model selected by `GEMINI_MODEL`, default `gemini-2.5-flash`), temperature 0.2, JSON response mode.

| Version | Change | Why | Evidence/result status |
|---|---|---|---|
| v1 | Basic food preference prompt; request a friendly recommendation from menu data. | Establish a minimal instruction baseline. | Saved as `v1/food-recommendation.txt`; no live model run recorded for this version. |
| v2 | Added budget, dietary preference, outlet/menu constraints and explicit no-invention rules. | Reduce irrelevant and unsupported recommendations. | Saved as `v2/food-recommendation.txt`; no live model run recorded for this version. |
| v3 | Added strict source-of-truth rule, uncertainty handling, JSON schema and recommendation cap. | Make output structured and safer to validate in the application. | Saved as `v3/food-recommendation.txt`; no live model run recorded for this version. |
| Final | Tightened schema and server-side allow-listing by food ID; prices/outlets are copied from database, not trusted from model output. | Prevent fabricated IDs/prices from reaching the UI. | Implemented in `controller/aiController.js`; execute live tests with a configured API key and record actual outputs before claiming model accuracy. |

Do not enter fabricated model-quality percentages. Attach dated sample requests/responses from real Gemini runs after configuring `GEMINI_API_KEY`.
