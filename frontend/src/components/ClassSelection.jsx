import React from 'react';
const ClassSelection = ({ selectedLevel, onBack, onClassSelect }) => {
  return (
    <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-xl">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-8 sm:mb-12 text-center">
        Select Your Class for {selectedLevel.title} Level
      </h1>
      <button
        onClick={onBack}
        className="mb-6 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg font-medium hover:bg-gray-400 transition-colors duration-200 flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Levels
      </button>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {selectedLevel.classes.map((classNumber) => (
          <button
            key={classNumber}
            onClick={() => onClassSelect(classNumber)}
            className={`py-6 px-4 text-xl font-bold text-white rounded-xl shadow-md transition-all duration-200 transform hover:scale-105 hover:shadow-lg ${selectedLevel.color}`}
          >
            Class {classNumber}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ClassSelection;