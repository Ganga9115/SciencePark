const express = require("express");
const { generateQuiz, checkAnswer } = require("../controllers/quizController");

const router = express.Router();

router.post("/", generateQuiz);        // Generate question
router.post("/check", checkAnswer);    // Check answer

module.exports = router;
