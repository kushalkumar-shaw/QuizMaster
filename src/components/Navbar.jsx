import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Moon, Sun, Trophy } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary-600 dark:text-primary-400">
          <Brain className="w-8 h-8" />
          <span>Quiz Master</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/leaderboard" className="flex items-center gap-2 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-medium">
            <Trophy className="w-5 h-5" />
            <span className="hidden sm:inline">Leaderboard</span>
          </Link>
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
