import React, { useState, useEffect } from 'react';
import { LiveMatch } from '../types';
import { Trophy, Calendar, Zap } from 'lucide-react';

interface LiveMatchWidgetProps {
  darkMode: boolean;
}

const INITIAL_MATCHES: LiveMatch[] = [
  {
    id: 'm1',
    homeTeam: 'USA',
    homeFlag: '🇺🇸',
    awayTeam: 'England',
    awayFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    homeScore: 1,
    awayScore: 1,
    minute: 68,
    status: 'LIVE',
    stadium: 'MetLife Stadium, NY/NJ',
    group: 'Group A'
  },
  {
    id: 'm2',
    homeTeam: 'Mexico',
    homeFlag: '🇲🇽',
    awayTeam: 'Argentina',
    awayFlag: '🇦🇷',
    homeScore: 0,
    awayScore: 0,
    minute: 24,
    status: 'LIVE',
    stadium: 'Estadio Azteca, Mexico City',
    group: 'Group C'
  },
  {
    id: 'm3',
    homeTeam: 'Canada',
    homeFlag: '🇨🇦',
    awayTeam: 'Germany',
    awayFlag: '🇩🇪',
    homeScore: 0,
    awayScore: 0,
    minute: 0,
    status: 'UPCOMING',
    stadium: 'BC Place, Vancouver',
    group: 'Group B'
  }
];

export const LiveMatchWidget: React.FC<LiveMatchWidgetProps> = ({ darkMode }) => {
  const [matches, setMatches] = useState<LiveMatch[]>(INITIAL_MATCHES);

  useEffect(() => {
    const interval = setInterval(() => {
      setMatches(prevMatches => 
        prevMatches.map(match => {
          if (match.status !== 'LIVE') return match;
          
          // Increment minute
          const nextMinute = match.minute + 1;
          const nextStatus = nextMinute >= 90 ? 'FT' as const : 'LIVE' as const;
          
          // Randomly trigger a score change
          let nextHomeScore = match.homeScore;
          let nextAwayScore = match.awayScore;
          if (Math.random() < 0.05) {
            if (Math.random() < 0.5) nextHomeScore += 1;
            else nextAwayScore += 1;
          }
          
          return {
            ...match,
            minute: nextMinute,
            status: nextStatus,
            homeScore: nextHomeScore,
            awayScore: nextAwayScore
          };
        })
      );
    }, 15000); // simulation interval

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`p-4 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} transition-all duration-300 relative overflow-hidden border border-blue-500/20`}>
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
      <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          <span className="font-bold text-sm tracking-wider uppercase font-outfit">Match Center</span>
        </div>
        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold bg-red-500/20 text-red-400 border border-red-500/30">
          <Zap className="w-3.5 h-3.5 animate-pulse" /> LIVE UPDATES
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {matches.map(match => (
          <div 
            key={match.id} 
            className={`p-3.5 rounded-xl flex flex-col justify-between transition-all duration-300 ${
              darkMode ? 'bg-slate-900/60 hover:bg-slate-900/90' : 'bg-white/60 hover:bg-white/90'
            } border border-white/5 shadow-md`}
          >
            <div className="flex items-center justify-between text-[11px] opacity-75 mb-2 font-medium">
              <span>{match.group}</span>
              <span className="max-w-[140px] truncate text-right">{match.stadium}</span>
            </div>

            <div className="flex items-center justify-between my-1">
              <div className="flex items-center gap-2 w-5/12">
                <span className="text-xl" role="img" aria-label={match.homeTeam}>{match.homeFlag}</span>
                <span className="font-bold text-sm tracking-wide">{match.homeTeam}</span>
              </div>

              <div className="flex flex-col items-center justify-center w-2/12">
                {match.status === 'LIVE' || match.status === 'FT' ? (
                  <div className="flex items-center gap-1.5 bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 rounded-md">
                    <span className="font-extrabold text-sm text-blue-400">{match.homeScore}</span>
                    <span className="text-[10px] text-gray-500">:</span>
                    <span className="font-extrabold text-sm text-blue-400">{match.awayScore}</span>
                  </div>
                ) : (
                  <Calendar className="w-4 h-4 text-purple-400" />
                )}
              </div>

              <div className="flex items-center gap-2 w-5/12 justify-end">
                <span className="font-bold text-sm tracking-wide">{match.awayTeam}</span>
                <span className="text-xl" role="img" aria-label={match.awayTeam}>{match.awayFlag}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-white/5 text-xs">
              {match.status === 'LIVE' ? (
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                  {match.minute}'
                </span>
              ) : match.status === 'FT' ? (
                <span className="text-gray-400 font-bold">Full Time</span>
              ) : (
                <span className="text-purple-400 font-bold">Upcoming - 18:00</span>
              )}
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/5 uppercase tracking-wider font-semibold">
                {match.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
