import React, { useState, useEffect } from 'react';
import { QuizQuestion } from '../types';

interface QuizAreaProps {
  quizData: QuizQuestion | undefined;
  onCorrectAnswer: () => void;
  loading: boolean;
}

const QuizArea: React.FC<QuizAreaProps> = ({ quizData, onCorrectAnswer, loading }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Reset state when new data loads
  useEffect(() => {
    setSelectedOption(null);
    setIsSubmitted(false);
  }, [quizData]);

  if (loading || !quizData) return null;

  const handleSelect = (index: number) => {
    if (isSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
    if (selectedOption === quizData.correctIndex) {
      onCorrectAnswer();
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mt-6">
      <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
        <span className="bg-blue-100 p-1 rounded">❓</span> שאלת חזרה
      </h3>
      
      <p className="text-lg font-medium mb-4 text-gray-800">{quizData.question}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        {quizData.options.map((option, idx) => {
            let baseClasses = "p-3 rounded-lg border-2 text-right transition-all duration-200 relative ";
            
            if (isSubmitted) {
                if (idx === quizData.correctIndex) {
                    baseClasses += "bg-green-100 border-green-500 text-green-800 font-bold ";
                } else if (idx === selectedOption) {
                    baseClasses += "bg-red-100 border-red-500 text-red-800 ";
                } else {
                    baseClasses += "border-gray-200 opacity-60 ";
                }
            } else {
                if (selectedOption === idx) {
                    baseClasses += "bg-blue-100 border-blue-500 text-blue-900 shadow-sm ";
                } else {
                    baseClasses += "bg-gray-50 border-gray-200 hover:border-blue-300 hover:bg-white cursor-pointer ";
                }
            }

            return (
                <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    className={baseClasses}
                    disabled={isSubmitted}
                >
                    <span className="ml-2 font-bold text-gray-400">{idx + 1}.</span> {option}
                    {isSubmitted && idx === quizData.correctIndex && (
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600 text-xl">✓</span>
                    )}
                </button>
            );
        })}
      </div>

      {!isSubmitted && (
        <button
            onClick={handleSubmit}
            disabled={selectedOption === null}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-lg shadow disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
            בדוק תשובה
        </button>
      )}

      {isSubmitted && (
        <div className={`mt-2 text-center font-bold p-2 rounded ${selectedOption === quizData.correctIndex ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
            {selectedOption === quizData.correctIndex ? "כל הכבוד! צברת ניקוד 🌟" : "לא נורא, נסה בפעם הבאה!"}
        </div>
      )}
    </div>
  );
};

export default QuizArea;
