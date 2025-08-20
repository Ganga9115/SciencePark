import React from "react";

const DifficultySelection = ({ onLevelSelect }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 ">
      {/* Heading */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 
        mb-16 text-center uppercase tracking-wider animate-pulse drop-shadow-lg">
        Select the Level of Difficulty
      </h1>

      {/* Cards Container */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-10">
        {/* Beginner */}
        <div
          onClick={() => onLevelSelect("beginner")}
          className="w-72 h-40 flex flex-col items-center justify-center bg-white rounded-2xl shadow-xl hover:shadow-2xl
          transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 cursor-pointer border border-gray-200"
        >
          <h2 className="text-2xl font-bold text-indigo-600">Beginner</h2>
          <p className="text-gray-500 mt-2 text-center">Start with simple questions and build confidence</p>
        </div>

        {/* Intermediate */}
        <div
          onClick={() => onLevelSelect("intermediate")}
          className="w-72 h-40 flex flex-col items-center justify-center bg-white rounded-2xl shadow-xl hover:shadow-2xl
          transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 cursor-pointer border border-gray-200"
        >
          <h2 className="text-2xl font-bold text-purple-600">Intermediate</h2>
          <p className="text-gray-500 mt-2 text-center">Take on moderate challenges to sharpen your skills</p>
        </div>

        {/* Advanced */}
        <div
          onClick={() => onLevelSelect("advanced")}
          className="w-72 h-40 flex flex-col items-center justify-center bg-white rounded-2xl shadow-xl hover:shadow-2xl
          transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 cursor-pointer border border-gray-200"
        >
          <h2 className="text-2xl font-bold text-pink-600">Advanced</h2>
          <p className="text-gray-500 mt-2 text-center">Push your limits with complex and tricky problems</p>
        </div>
      </div>
    </div>
  );
};

export default DifficultySelection;
