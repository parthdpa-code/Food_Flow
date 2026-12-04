const express = require("express");
const router = express.Router();
const aiController = require("../controller/aiController");

// Lightweight per-process guard against accidental repeated AI requests.
const requestWindows = new Map();
function aiRateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "unknown";
  const windowMs = 10 * 60 * 1000;
  const current = requestWindows.get(key) || { start: now, count: 0 };
  if (now - current.start >= windowMs) { current.start = now; current.count = 0; }
  current.count += 1;
  requestWindows.set(key, current);
  if (current.count > 20) return res.status(429).json({ error: "Too many recommendation requests. Please wait a few minutes and try again." });
  return next();
}
router.post("/recommendations", aiRateLimit, aiController.recommend);
module.exports = router;
