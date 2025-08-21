// quizGroq.js
require('dotenv').config();
const Groq = require('groq-sdk');
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

/**
 * Safely call Groq and parse STRICT JSON.
 * If the model returns extra text, we extract the first {...} block.
 */
async function askGROQ(prompt, { model = "llama3-8b-8192", temperature = 0.7, max_tokens = 512 } = {}) {
  try {
    const response = await groq.chat.completions.create({
      model,
      messages: [{ role: 'user', content: prompt }],
      temperature,
      max_tokens
    });

    let text = response.choices?.[0]?.message?.content?.trim() || "";

    // Extract JSON between the first "{" and the last "}"
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("No JSON found in response");
    const jsonText = match[0];

    const parsed = JSON.parse(jsonText);

    // Minimal validation for MCQ shape
    if (!parsed.question || !Array.isArray(parsed.options) || parsed.options.length !== 4 || !parsed.answer) {
      throw new Error("Parsed JSON missing required MCQ fields");
    }
    // Ensure answer is one of the options (if not, force-correct to first option to avoid crash)
    if (!parsed.options.includes(parsed.answer)) {
      parsed.answer = parsed.options[0];
    }

    return parsed;
  } catch (err) {
    console.error("❌ askGROQ error:", err.message);
    return null;
  }
}

/**
 * Generate ONE Science MCQ for the given class & difficulty (TN State Board).
 */
async function generateScienceMCQ(stdClass, difficulty, topicHint = "") {
  const topicLine = topicHint?.trim()
    ? `- Topic focus (hint): "${topicHint}". If broad/empty, choose a suitable sub-topic from the TN State Board syllabus.\n`
    : `- Topic: choose a suitable sub-topic from the TN State Board syllabus.\n`;

  const prompt = `
You are a strict quiz generator for Tamil Nadu State Board **Science** only.

Requirements:
- Class (Standard): ${stdClass}
- Subject: Science only (include physics/chemistry/biology as applicable to class)
${topicLine}- Difficulty: "${difficulty}" → Make stem + distractors reflect this level.
- Output ONLY JSON (no extra text).
- Create exactly ONE multiple-choice question with FOUR options.
- The "answer" MUST be EXACTLY one of the "options".
- Keep language clear and syllabus-aligned for TN State Board.
- Avoid overly niche/out-of-syllabus content.

JSON shape:
{
  "question": "string",
  "type": "mcq",
  "options": ["option1","option2","option3","option4"],
  "answer": "one of the options exactly",
  "explanation": "brief reason for the correct answer",
  "subtopic": "short subtopic tag (e.g., 'Life Processes - Respiration')"
}

Examples (FORMAT ONLY; do not repeat these):
{
  "question": "Which part of the cell controls its activities?",
  "type": "mcq",
  "options": ["Nucleus", "Ribosome", "Mitochondrion", "Chloroplast"],
  "answer": "Nucleus",
  "explanation": "The nucleus regulates cell activities and contains genetic material.",
  "subtopic": "Cell Biology"
}
`;

  // Try a couple times if the model goes off-format
  for (let attempt = 1; attempt <= 3; attempt++) {
    const q = await askGROQ(prompt, { temperature: attempt === 1 ? 0.5 : 0.7 });
    if (q) return q;
  }
  return null;
}

module.exports = {
  generateScienceMCQ
};
