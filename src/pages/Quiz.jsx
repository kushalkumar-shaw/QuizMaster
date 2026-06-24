import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { questions } from '../data/questions';
import Timer from '../components/Timer';
import ProgressBar from '../components/ProgressBar';

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const selectedCategory = location.state?.category || 'Any';
  const selectedDifficulty = location.state?.difficulty || 'Any';
  const requestedCount = location.state?.count || 5;

  const [quizQuestions, setQuizQuestions] = useState([]);

  useEffect(() => {
    let filtered = questions;

    if (selectedCategory !== 'Any') {
      filtered = filtered.filter((q) => q.category === selectedCategory);
    }
    
    if (selectedDifficulty !== 'Any') {
      filtered = filtered.filter((q) => q.difficulty === selectedDifficulty);
    }

    // Shuffle array
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    
    // Slice to requested count
    if (requestedCount !== 'All') {
      setQuizQuestions(shuffled.slice(0, requestedCount));
    } else {
      setQuizQuestions(shuffled);
    }
  }, [selectedCategory, selectedDifficulty, requestedCount]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(30);

  useEffect(() => {
    // Only navigate away if we are sure there are no questions after initialization
    if (quizQuestions.length === 0 && currentIndex === 0 && !location.state) {
      // It might just be initializing, but if there's genuinely no state, go home.
      // Wait for quizQuestions to populate first.
    }
  }, [quizQuestions, currentIndex, location.state]);

  if (quizQuestions.length === 0) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const currentQuestion = quizQuestions[currentIndex];

  if (!currentQuestion) return null;

  const handleTimeout = () => {
    handleNextQuestion(true); // true indicates timeout (wrong answer implicitly)
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNextQuestion = (isTimeout = false) => {
    if (!selectedOption && !isTimeout) return; // Prevent skipping unless timeout

    const isCorrect = selectedOption === currentQuestion.answer;
    
    if (isCorrect && !isTimeout) {
      setScore((prev) => prev + 10);
      setCorrectCount((prev) => prev + 1);
    } else {
      setWrongCount((prev) => prev + 1);
    }

    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setTimeRemaining(30); // Reset timer
    } else {
      // Quiz finished
      navigate('/result', {
        state: {
          score: (isCorrect && !isTimeout) ? score + 10 : score,
          total: quizQuestions.length,
          correctCount: (isCorrect && !isTimeout) ? correctCount + 1 : correctCount,
          wrongCount: (!isCorrect || isTimeout) ? wrongCount + 1 : wrongCount,
        }
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 animate-fade-in">
      <div className="glass rounded-3xl p-8 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-semibold mr-2">
              {currentQuestion.category}
            </span>
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-full text-sm font-semibold">
              {currentQuestion.difficulty}
            </span>
          </div>
          <Timer 
            duration={30} 
            timeRemaining={timeRemaining} 
            setTimeRemaining={setTimeRemaining} 
            onTimeout={handleTimeout} 
          />
        </div>

        <ProgressBar current={currentIndex + 1} total={quizQuestions.length} />

        <div className="mt-8 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(option)}
              className={`
                w-full text-left p-4 rounded-xl border-2 transition-all duration-300 font-medium text-lg
                ${selectedOption === option 
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 shadow-md' 
                  : 'border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                }
              `}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <button
            onClick={() => handleNextQuestion(false)}
            disabled={!selectedOption}
            className={`
              px-8 py-3 rounded-full font-bold text-lg transition-all duration-300
              ${selectedOption 
                ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-primary-500/50 hover:-translate-y-1' 
                : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
              }
            `}
          >
            {currentIndex + 1 === quizQuestions.length ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
