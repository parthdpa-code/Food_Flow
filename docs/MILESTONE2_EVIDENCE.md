# Milestone 2 evidence checklist — FoodFlow

## Application screenshots (capture from a real running app)
1. `01-student-menu-ai.png` — student dashboard showing the AI recommendation form and menu.
2. `02-ai-recommendation-result.png` — actual Gemini recommendation result with model/prompt version visible.
3. `03-admin-or-order-flow.png` — genuine admin menu/order workflow or order confirmation.
4. `04-github-repository.png` — public repository root and dated commit history.

Do not use mockups or generated screenshots as run evidence.

## Test evidence
- Run `cd backend && npm test` (11 automated unit tests).
- Run the live app with MongoDB and `GEMINI_API_KEY` configured.
- Execute scenarios in `backend/test-data/ai-test-cases.json`; record HTTP status, actual response, date and Pass/Fail.
- The current automated tests do not call Gemini or MongoDB. Do not claim the live integration passed until it has been run.

## Team contribution table
Fill `docs/TEAM_CONTRIBUTIONS_TEMPLATE.md` with actual names, enrollment numbers, task evidence and percentages totaling 100%. Every member must agree.
