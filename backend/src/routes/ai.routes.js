const express = require('express');
const aiRouter = express.Router();
const { breakTaskIntoSubtasks } = require('../services/ai.service');
aiRouter.post('/break-task', async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Title required" });
    }

    const rawOutput = await breakTaskIntoSubtasks(title, description);

    // Remove markdown if present
    const cleaned = rawOutput.replace(/```json|```/g, "").trim();

    let parsed;

    try {
      parsed = JSON.parse(cleaned);
    } catch (err) {
      console.error("AI Raw Output:", rawOutput);
      return res.status(500).json({ error: "Invalid AI response format" });
    }

    if (!parsed.subtasks || !Array.isArray(parsed.subtasks)) {
      return res.status(500).json({ error: "Malformed AI response" });
    }

    res.json(parsed);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed" });
  }
});

module.exports = aiRouter;
