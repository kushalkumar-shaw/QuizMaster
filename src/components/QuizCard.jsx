import React from 'react';

const QuizCard = ({ title, description, icon: Icon, onClick, isSelected }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        glass p-6 rounded-2xl cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl
        ${isSelected ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'hover:border-primary-300 dark:hover:border-primary-700'}
      `}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-xl ${isSelected ? 'bg-primary-500 text-white' : 'bg-primary-100 dark:bg-slate-700 text-primary-600 dark:text-primary-400'}`}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-sm">
        {description}
      </p>
    </div>
  );
};

export default QuizCard;
