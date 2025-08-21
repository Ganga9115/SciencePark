import { useState, useEffect } from "react";

export default function QuizPage() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch("http://localhost:5000/api/quiz", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stdClass: "10", difficulty: "Intermediate" }),
        });
        const data = await res.json();

        if (data && data.question) {
          setQuestions([data]);
        } else if (Array.isArray(data)) {
          setQuestions(data);
        }
      } catch (err) {
        console.error("Error fetching questions:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);

  const handleAnswerClick = async (selected) => {
    const currentQ = questions[current];
    try {
      const res = await fetch("http://localhost:5000/api/quiz/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedAnswer: selected,
          correctAnswer: currentQ.answer,
        }),
      });
      const result = await res.json();

      if (result.correct) {
        setFeedback("✅ Correct!");
        setScore(score + 1);
        setTimeout(() => {
          setFeedback("");
          const nextQ = current + 1;
          if (nextQ < questions.length) {
            setCurrent(nextQ);
          } else {
            setShowScore(true);
          }
        }, 1000); // move to next after 1 sec
      } else {
        setFeedback("❌ Wrong, try again!");
      }
    } catch (err) {
      console.error("Error checking answer:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl font-semibold">Loading questions...</p>
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <p className="text-xl text-red-500 font-semibold">No questions found ❌</p>
      </div>
    );
  }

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
            {feedback && (
              <p
                className={`mt-4 font-semibold ${
                  feedback.includes("Correct") ? "text-green-600" : "text-red-600"
                }`}
              >
                {feedback}
              </p>
            )}
            <p className="mt-4 text-gray-500">
              Question {current + 1} of {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
