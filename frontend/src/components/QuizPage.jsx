// QuizPage.jsx
import { useState } from "react";

export default function QuizPage() {
  const questions = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Rome"],
      answer: "Paris",
    },
    {
      question: "Which language runs in a web browser?",
      options: ["Java", "C", "Python", "JavaScript"],
      answer: "JavaScript",
    },
    {
      question: "Who developed React.js?",
      options: ["Google", "Facebook", "Microsoft", "Amazon"],
      answer: "Facebook",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswerClick = (selected) => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }
    const nextQ = current + 1;
    if (nextQ < questions.length) {
      setCurrent(nextQ);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-xl">
        {showScore ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Quiz Completed 🎉</h2>
            <p className="text-lg">
              Your Score: {score} / {questions.length}
            </p>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-semibold mb-4">
              {questions[current].question}
            </h2>
            <div className="grid gap-3">
              {questions[current].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(option)}
                  className="px-4 py-2 rounded-xl border border-gray-300 bg-gray-50 hover:bg-blue-500 hover:text-white transition"
                >
                  {option}
                </button>
              ))}
            </div>
            <p className="mt-4 text-gray-500">
              Question {current + 1} of {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
