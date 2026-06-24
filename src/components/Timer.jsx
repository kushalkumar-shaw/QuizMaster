import React, { useEffect } from 'react';
import { Timer as TimerIcon } from 'lucide-react';

const Timer = ({ duration, timeRemaining, setTimeRemaining, onTimeout }) => {
  useEffect(() => {
    if (timeRemaining <= 0) {
      onTimeout();
      return;
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining, onTimeout, setTimeRemaining]);

  const percentage = (timeRemaining / duration) * 100;
  
  // Color coding based on time left
  let colorClass = 'text-green-500';
  if (percentage < 30) colorClass = 'text-red-500';
  else if (percentage < 60) colorClass = 'text-yellow-500';

  return (
    <div className="flex items-center gap-3 bg-white dark:bg-slate-800 px-4 py-2 rounded-full shadow-sm border border-slate-200 dark:border-slate-700">
      <TimerIcon className={`w-5 h-5 ${colorClass}`} />
      <span className={`font-mono text-lg font-bold ${colorClass}`}>
        {timeRemaining}s
      </span>
    </div>
  );
};

export default Timer;
