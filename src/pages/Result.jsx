import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Award, CheckCircle, XCircle, RotateCcw, Home } from 'lucide-react';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { score = 0, total = 0, correctCount = 0, wrongCount = 0 } = location.state || {};
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const [username, setUsername] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!location.state) {
      navigate('/');
    }
  }, [location.state, navigate]);

  if (!location.state) return null;

  let performanceMessage = 'Keep Practicing';
  let messageColor = 'text-red-500';
  if (percentage >= 80) {
    performanceMessage = 'Excellent';
    messageColor = 'text-green-500';
  } else if (percentage >= 50) {
    performanceMessage = 'Good';
    messageColor = 'text-yellow-500';
  }

  const handleSaveScore = () => {
    if (!username.trim()) return;
    const newEntry = {
      id: Date.now().toString(),
      username: username.trim(),
      score,
      percentage,
      date: new Date().toLocaleDateString()
    };
    const existing = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    existing.push(newEntry);
    localStorage.setItem('quizLeaderboard', JSON.stringify(existing));
    setSaved(true);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 animate-fade-in">
      <div className="glass rounded-3xl p-8 shadow-2xl text-center relative overflow-hidden">
        {/* Animated Background Blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />

        <div className="relative z-10">
          <Award className={`w-24 h-24 mx-auto mb-6 ${messageColor}`} />
          <h1 className="text-4xl font-extrabold mb-2 text-slate-800 dark:text-slate-100">
            {performanceMessage}!
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
            You completed the quiz. Here are your results:
          </p>

          {/* Score Circle Animation */}
          <div className="flex justify-center mb-8">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" className="text-slate-200 dark:text-slate-700" />
                <circle 
                  cx="50" cy="50" r="45" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="10" 
                  strokeDasharray={`${(percentage / 100) * 283} 283`}
                  className={`transition-all duration-1000 ease-out ${messageColor}`} 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-slate-800 dark:text-slate-100">{percentage}%</span>
                <span className="text-sm font-medium text-slate-500">Score: {score}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="glass p-4 rounded-2xl flex flex-col items-center">
              <CheckCircle className="w-8 h-8 text-green-500 mb-2" />
              <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{correctCount}</span>
              <span className="text-slate-500 text-sm">Correct</span>
            </div>
            <div className="glass p-4 rounded-2xl flex flex-col items-center">
              <XCircle className="w-8 h-8 text-red-500 mb-2" />
              <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{wrongCount}</span>
              <span className="text-slate-500 text-sm">Wrong</span>
            </div>
          </div>

          {!saved ? (
            <div className="mb-8 flex gap-2 justify-center">
              <input 
                type="text" 
                placeholder="Enter your name to save score" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button 
                onClick={handleSaveScore}
                className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl transition-colors"
              >
                Save
              </button>
            </div>
          ) : (
            <p className="text-green-500 font-semibold mb-8">Score saved successfully!</p>
          )}

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-full font-bold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Retry Quiz
            </button>
            <button 
              onClick={() => navigate('/')}
              className="flex items-center justify-center gap-2 px-8 py-3 rounded-full font-bold bg-primary-600 text-white hover:bg-primary-700 transition-colors shadow-lg hover:shadow-primary-500/50"
            >
              <Home className="w-5 h-5" />
              Go Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;
