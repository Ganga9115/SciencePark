const { generateScienceMCQ } = require("../services/groqClient");

async function generateQuiz(req, res) {
  try {
    const { stdClass, difficulty, topicHint } = req.body;

    if (!stdClass || !difficulty) {
      return res.status(400).json({ error: "stdClass and difficulty are required" });
    }

    const question = await generateScienceMCQ(stdClass, difficulty, topicHint);

    if (!question) {
      return res.status(500).json({ error: "Failed to generate question" });
    }

    res.json(question);
  } catch (err) {
    console.error("Quiz generation error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
}

// ✅ API to check answer
async function checkAnswer(req, res) {
  try {
    const { selectedAnswer, correctAnswer } = req.body;

    if (!selectedAnswer || !correctAnswer) {
      return res.status(400).json({ error: "selectedAnswer and correctAnswer required" });
    }

    const isCorrect = selectedAnswer === correctAnswer;
    res.json({ correct: isCorrect });
  } catch (err) {
    console.error("Answer check error:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = { generateQuiz, checkAnswer };
