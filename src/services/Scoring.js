const providers = require("../llms/providers.json");

function scoreProvider(provider, weights) {
  return (
    provider.cost * (weights.cost || 1) +
    provider.speed * (weights.speed || 1) +
    provider.accuracy * (weights.accuracy || 1)
  );
}

function filterAndScoreProviders(promptType, weights) {
  const filtered = providers.filter(p => p.type.includes(promptType));
  return filtered.map(p => ({
    ...p,
    score: scoreProvider(p, weights)
  })).sort((a, b) => b.score - a.score);
}

module.exports = { filterAndScoreProviders };


// File: backend/routes/routePrompt.js
const express = require("express");
const router = express.Router();
const { classifyPrompt } = require("../services/PromptClassifier");
const { filterAndScoreProviders } = require("../services/Scoring");

router.post("/route-prompt", (req, res) => {
  const { prompt, weights } = req.body;
  const type = classifyPrompt(prompt);
  const results = filterAndScoreProviders(type, weights);
  res.json({ selected: results[0], all: results });
});

module.exports = router;
