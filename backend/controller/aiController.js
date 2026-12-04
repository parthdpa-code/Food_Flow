const fs = require("fs");
const path = require("path");
const Food = require("../models/Food");
const FINAL_PROMPT = fs.readFileSync(path.join(__dirname, "../prompts/final/food-recommendation.txt"), "utf8");
function validateRecommendationInput(body = {}) {
  const userRequest = typeof body.userRequest === "string" ? body.userRequest.trim() : "";
  const budgetINR = body.budgetINR === "" || body.budgetINR === null || body.budgetINR === undefined ? null : Number(body.budgetINR);
  const dietaryPreference = typeof body.dietaryPreference === "string" ? body.dietaryPreference.trim().slice(0, 80) : "";
  if (!userRequest || userRequest.length < 3) return { error: "Tell FoodFlow what you feel like eating (at least 3 characters)." };
  if (userRequest.length > 500) return { error: "Please keep your request under 500 characters." };
  if (budgetINR !== null && (!Number.isFinite(budgetINR) || budgetINR < 0 || budgetINR > 100000)) return { error: "Enter a valid budget between ₹0 and ₹100,000." };
  return { value: { userRequest, budgetINR, dietaryPreference } };
}
function parseModelJson(text) {
  const cleaned = String(text || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const start = cleaned.indexOf("{"); const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("AI returned an invalid response. Please try again.");
  const parsed = JSON.parse(cleaned.slice(start, end + 1));
  if (!parsed || typeof parsed.message !== "string" || !Array.isArray(parsed.recommendations)) throw new Error("AI returned an unexpected response format. Please try again.");
  return parsed;
}
exports.recommend = async (req, res) => {
  const checked = validateRecommendationInput(req.body);
  if (checked.error) return res.status(400).json({ error: checked.error });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: "AI recommendations are not configured yet. Add GEMINI_API_KEY to the backend environment and restart the server." });
  try {
    const foods = await Food.find({ available: true }).select("_id name price category description outlet_name").lean();
    const { userRequest, budgetINR, dietaryPreference } = checked.value;
    const catalog = foods.map((food) => ({ _id: String(food._id), name: food.name, price: food.price, category: food.category, description: food.description, outlet_name: food.outlet_name, available: true }));
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || "gemini-2.5-flash"}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: FINAL_PROMPT }] }, contents: [{ role: "user", parts: [{ text: JSON.stringify({ userRequest, budgetINR, dietaryPreference, availableMenu: catalog }) }] }], generationConfig: { temperature: 0.2, responseMimeType: "application/json" } })
    });
    const payload = await response.json();
    if (!response.ok) { console.error("Gemini request failed:", payload.error?.message || response.status); return res.status(502).json({ error: "The recommendation service is temporarily unavailable. Please try again." }); }
    const modelText = payload.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("");
    const result = parseModelJson(modelText);
    const byId = new Map(catalog.map((item) => [item._id, item]));
    const recommendations = result.recommendations.filter((item) => item && byId.has(String(item.foodId))).map((item) => {
      const actual = byId.get(String(item.foodId));
      return { foodId: actual._id, name: actual.name, outlet: actual.outlet_name || "", price: actual.price, reason: String(item.reason || "Matches your request.").slice(0, 240) };
    }).filter((item) => budgetINR === null || item.price <= budgetINR).slice(0, 3);
    return res.json({ message: String(result.message).slice(0, 500), recommendations, model: process.env.GEMINI_MODEL || "gemini-2.5-flash", promptVersion: "final-v3" });
  } catch (error) { console.error("Recommendation error:", error.message); return res.status(500).json({ error: "Could not generate recommendations. Please try again." }); }
};
exports._test = { validateRecommendationInput, parseModelJson, FINAL_PROMPT };
