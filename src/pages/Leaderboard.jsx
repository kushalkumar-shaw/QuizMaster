import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Star } from 'lucide-react';

const DUMMY_DATA = [
  { id: 'd1', username: 'Alex', score: 100, percentage: 100, date: '10/25/2023' },
  { id: 'd2', username: 'Sam', score: 90, percentage: 90, date: '10/24/2023' },
  { id: 'd3', username: 'Jordan', score: 80, percentage: 80, date: '10/26/2023' },
];

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
    const combined = [...DUMMY_DATA, ...saved];
    // Sort by score descending
    combined.sort((a, b) => b.score - a.score);
    // Keep top 10
    setLeaderboard(combined.slice(0, 10));
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-8 animate-fade-in">
      <div className="text-center mb-10">
        <Trophy className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-slate-100">
          Leaderboard
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mt-2">
          Top players from around the world
        </p>
      </div>

      <div className="glass rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <th className="px-6 py-4 font-bold">Rank</th>
                <th className="px-6 py-4 font-bold">Username</th>
                <th className="px-6 py-4 font-bold text-center">Score</th>
                <th className="px-6 py-4 font-bold text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700/50">
              {leaderboard.map((entry, index) => {
                let RankIcon = null;
                let rankColor = 'text-slate-500';
                
                if (index === 0) {
                  RankIcon = Trophy;
                  rankColor = 'text-yellow-500';
                } else if (index === 1) {
                  RankIcon = Medal;
                  rankColor = 'text-slate-400';
                } else if (index === 2) {
                  RankIcon = Medal;
                  rankColor = 'text-amber-600';
                } else {
                  RankIcon = Star;
                  rankColor = 'text-primary-400';
                }

                return (
                  <tr 
                    key={entry.id || index} 
                    className="hover:bg-primary-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 font-bold">
                        <RankIcon className={`w-5 h-5 ${rankColor}`} />
                        <span className={index < 3 ? rankColor : 'text-slate-600 dark:text-slate-400'}>
                          #{index + 1}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">
                      {entry.username}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-bold">
                        {entry.score}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-slate-500 dark:text-slate-400">
                      {entry.date}
                    </td>
                  </tr>
                );
              })}
              {leaderboard.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-8 text-center text-slate-500">
                    No scores recorded yet. Be the first!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
