import React from 'react';
import { Trophy, ShieldAlert, Heart, Calendar } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
  setCurrentPage: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ darkMode, setCurrentPage }) => {
  return (
    <footer className={`py-10 border-t ${
      darkMode ? 'bg-slate-950/80 border-white/5 text-gray-400' : 'bg-slate-50 border-black/5 text-slate-600'
    } transition-colors duration-300 relative overflow-hidden`}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Vision */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                🏆
              </div>
              <span className="font-extrabold text-sm tracking-widest text-white font-outfit uppercase">
                FIFA WORLD CUP 2026
              </span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm mb-4">
              Building a smart, sustainable, and fully accessible stadium experience. Driven by generative AI to guide fans, volunteers, and operations seamlessly throughout the tournament.
            </p>
            <div className="flex items-center gap-2 text-xs">
              <Calendar className="w-4 h-4 text-purple-400" />
              <span>June 11 – July 19, 2026</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-4 font-outfit">Core Services</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentPage('assistant')} className="hover:text-blue-400 transition-colors">
                  Generative AI Assistant
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('navigation')} className="hover:text-blue-400 transition-colors">
                  Stadium Seat Finder
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('crowd')} className="hover:text-blue-400 transition-colors">
                  Live Queue Waiting times
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('transport')} className="hover:text-blue-400 transition-colors">
                  Carbon-Neutral Travel
                </button>
              </li>
            </ul>
          </div>

          {/* Dashboards & Support */}
          <div>
            <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-4 font-outfit">Administration</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentPage('volunteer')} className="hover:text-purple-400 transition-colors">
                  Volunteer Portal
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('organizer')} className="hover:text-purple-400 transition-colors">
                  Organizer Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentPage('accessibility')} className="hover:text-purple-400 transition-colors">
                  Accessibility Aids
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('emergency')} 
                  className="hover:text-red-400 font-bold transition-colors flex items-center gap-1 text-red-500"
                >
                  <ShieldAlert className="w-3.5 h-3.5" /> Emergency Support
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs">
          <span>&copy; {new Date().getFullYear()} FIFA World Cup 2026. Jointly Hosted by USA, Canada, and Mexico.</span>
          <span className="flex items-center gap-1.5 mt-2 sm:mt-0">
            Engineered with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for global fans.
          </span>
        </div>
      </div>
    </footer>
  );
};
