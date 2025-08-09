const axios = require("axios");

async function callLLM(providerName, prompt) {
  // Simulate API call - integrate real API here
  return `Response from ${providerName}: [simulated reply to '${prompt}']`;
}

module.exports = { callLLM };


// File: backend/routes/callLLM.js
const express = require("express");
const router = express.Router();
const { callLLM } = require("../services/LLMService");

router.post("/call-llm", async (req, res) => {
  const { provider, prompt } = req.body;
  const response = await callLLM(provider, prompt);
  res.json({ output: response });
});

module.exports = router;
