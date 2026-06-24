import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code, FlaskConical, Globe, Activity, BookOpen, Layers } from 'lucide-react';
import QuizCard from '../components/QuizCard';
import { categories, difficulties } from '../data/questions';

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Programming': return Code;
    case 'Science': return FlaskConical;
    case 'General Knowledge': return Globe;
    case 'Sports': return Activity;
    case 'History': return BookOpen;
    default: return Layers;
  }
};

const Home = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('Any');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Any');
  const [questionCount, setQuestionCount] = useState(5);

  const questionCounts = [3, 5, 10, 15, 'All'];
  const allCategories = ['Any', ...categories];
  const allDifficulties = ['Any', ...difficulties];

  const handleStartQuiz = () => {
    navigate('/quiz', { 
      state: { 
        category: selectedCategory, 
        difficulty: selectedDifficulty,
        count: questionCount
      } 
    });
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[80vh] gap-12 animate-fade-in">
      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">
          Quiz Master
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Challenge yourself and improve your knowledge
        </p>
      </div>

      <div className="w-full space-y-8">
        <div>
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">Select Category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {allCategories.map((category) => (
              <QuizCard
                key={category}
                title={category}
                description={category === 'Any' ? "Mix of all topics" : "Test your skills"}
                icon={getCategoryIcon(category)}
                isSelected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">Select Difficulty</h2>
          <div className="flex flex-wrap gap-4">
            {allDifficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`
                  px-6 py-2 rounded-full font-medium transition-all duration-300
                  ${selectedDifficulty === diff 
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }
                `}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-200">Number of Questions</h2>
          <div className="flex flex-wrap gap-4">
            {questionCounts.map((count) => (
              <button
                key={count}
                onClick={() => setQuestionCount(count)}
                className={`
                  px-6 py-2 rounded-full font-medium transition-all duration-300
                  ${questionCount === count 
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                  }
                `}
              >
                {count}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center pt-8">
          <button
            onClick={handleStartQuiz}
            className="px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-full shadow-xl hover:shadow-primary-500/50 hover:-translate-y-1 transition-all duration-300"
          >
            Start Quiz
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
