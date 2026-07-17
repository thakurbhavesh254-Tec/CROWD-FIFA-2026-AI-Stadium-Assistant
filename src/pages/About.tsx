import React from 'react';
import { Trophy, Calendar, MapPin, Globe, Sparkles, Cpu } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

export const About: React.FC<AboutProps> = ({ darkMode }) => {
  return (
    <div className="space-y-6 animate-fade-in pb-8">
      {/* Overview Banner */}
      <div className={`p-6 md:p-8 rounded-3xl ${
        darkMode ? 'bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950' : 'bg-gradient-to-br from-blue-100 via-white to-purple-100'
      } border border-blue-500/10 shadow-xl relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-purple-500/20 text-purple-400 border border-purple-500/30">
            <Trophy className="w-4 h-4" /> TOURNAMENT BRIEF
          </div>
          <h2 className="text-2xl md:text-3xl font-black font-outfit text-white leading-tight">
            FIFA World Cup 2026<sup>&reg;</sup>
          </h2>
          <p className="text-xs leading-relaxed opacity-85">
            The 23rd FIFA World Cup will be jointly hosted by 16 cities across the United States, Canada, and Mexico. For the first time, the tournament will feature 48 competing nations playing a total of 104 matches, representing the largest single-sport event in global history.
          </p>
        </div>
      </div>

      {/* Host Cities Grid */}
      <div className="space-y-3">
        <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider text-white">Host Countries Showcase</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
          {[
            { flag: '🇺🇸', country: 'United States', cities: '11 Host Cities', details: 'East Rutherford (NY/NJ), Los Angeles, Miami, Dallas, Atlanta, Kansas City, Seattle, San Francisco, Boston, Philadelphia, Houston.' },
            { flag: '🇲🇽', country: 'Mexico', cities: '3 Host Cities', details: 'Mexico City (Estadio Azteca), Monterrey (Estadio BBVA), Guadalajara (Estadio Akron).' },
            { flag: '🇨🇦', country: 'Canada', cities: '2 Host Cities', details: 'Vancouver (BC Place), Toronto (BMO Field).' }
          ].map((item, idx) => (
            <div key={idx} className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5 space-y-2`}>
              <span className="text-3xl" role="img" aria-label={item.country}>{item.flag}</span>
              <h4 className="font-extrabold text-sm text-white font-outfit">{item.country}</h4>
              <span className="text-[10px] text-purple-400 font-bold block">{item.cities}</span>
              <p className="text-[11px] text-gray-400 leading-relaxed">{item.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* App Tech Info */}
      <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5 flex flex-col md:flex-row gap-6 items-start md:items-center`}>
        <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center shrink-0">
          <Cpu className="w-6 h-6" />
        </div>
        <div className="space-y-1.5 flex-1">
          <h4 className="font-extrabold text-sm text-white font-outfit">AI Stadium Assistant Application v1.0</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            Constructed with modern responsive state layers, this application represents the interface standard deployed in connected stadiums. Generative AI engines simulate operations guidance to maximize convenience, safety, and carbon offset transparency.
          </p>
        </div>
      </div>
    </div>
  );
};
