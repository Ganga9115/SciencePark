import { useState } from "react";
import DifficultySelection from "./DifficultySelection";
import ClassSelection from "./ClassSelection";

const MainContent = () => {
  const [currentPage, setCurrentPage] = useState("home");

  const levels = {
    beginner: {
      title: "Beginner",
      description: "Classes 6 & 7",
      classes: [6, 7],
      color: "bg-green-500",
    },
    intermediate: {
      title: "Intermediate",
      description: "Classes 8, 9 & 10",
      classes: [8, 9, 10],
      color: "bg-yellow-500",
    },
    advanced: {
      title: "Advanced",
      description: "Classes 11 & 12",
      classes: [11, 12],
      color: "bg-red-500",
    },
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans flex flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        {currentPage === "home" ? (
          <DifficultySelection levels={levels} onLevelSelect={setCurrentPage} />
        ) : (
          <ClassSelection
            selectedLevel={levels[currentPage]}
            onBack={() => setCurrentPage("home")}
            onClassSelect={(classNumber) =>
              console.log(`Fetching questions for Class ${classNumber}...`)
            }
          />
        )}
      </div>
    </div>
  );
};

export default MainContent;
