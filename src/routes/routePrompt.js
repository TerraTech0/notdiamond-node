import { Router } from "express";

const router = Router();

router.post("/llm", (req, res) => {
  // Example: echo back the input
  const { input } = req.body;
  res.json({ result: `LLM received: ${input}` });
});

export default router;