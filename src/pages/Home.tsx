import React, { useState, useEffect } from 'react';
import { 
  Bot, Navigation, Users, Bus, Leaf, Accessibility as AccessIcon, 
  UserCheck, AlertTriangle, ShieldCheck, Trophy, Sparkles, MapPin 
} from 'lucide-react';
import { LiveMatchWidget } from '../components/LiveMatchWidget';

interface HomeProps {
  darkMode: boolean;
  setCurrentPage: (page: string) => void;
  favoriteStadium: string;
  setFavoriteStadium: (stadium: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  darkMode,
  setCurrentPage,
  favoriteStadium,
  setFavoriteStadium
}) => {
  const [stats, setStats] = useState({
    activeUsers: 84320,
    volunteersOnDuty: 4120,
    co2Saved: 12450,
    avgWaitTime: 12
  });

  const stadiumsList = [
    'MetLife Stadium, East Rutherford',
    'SoFi Stadium, Los Angeles',
    'Estadio Azteca, Mexico City',
    'BC Place, Vancouver',
    'Mercedes-Benz Stadium, Atlanta',
    'Hard Rock Stadium, Miami',
    'AT&T Stadium, Dallas font'
  ];

  // Dynamic statistics ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 5) - 2,
        volunteersOnDuty: prev.volunteersOnDuty + Math.floor(Math.random() * 3) - 1,
        co2Saved: prev.co2Saved + Math.floor(Math.random() * 4),
        avgWaitTime: Math.max(5, Math.min(30, prev.avgWaitTime + (Math.random() > 0.5 ? 1 : -1)))
      }));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const featureCards = [
    {
      id: 'assistant',
      title: 'Multilingual GenAI Chatbot',
      desc: 'Ask seat directions, menu food availability, gate queues, or translate warnings instantly.',
      icon: Bot,
      color: 'from-blue-600 to-cyan-500'
    },
    {
      id: 'navigation',
      title: 'Shortest Path Stadium Nav',
      desc: 'Interact with high-fidelity stadium maps to find rest points, merchandise stands, and seat paths.',
      icon: Navigation,
      color: 'from-purple-600 to-indigo-500'
    },
    {
      id: 'crowd',
      title: 'Live Gate Queue Density',
      desc: 'Check live waiting times at Gates A-F. Receive routing recommendations to bypass queues.',
      icon: Users,
      color: 'from-pink-600 to-purple-500'
    },
    {
      id: 'transport',
      title: 'Smart Transit Planner',
      desc: 'Track Metro, Bus, or walking routes, compare travel costs and choose eco-friendly transit.',
      icon: Bus,
      color: 'from-emerald-600 to-teal-500'
    },
    {
      id: 'sustainability',
      title: 'Green Footprint & Refills',
      desc: 'Calculate carbon footprint offsets, locate bottle refills, and claim recycling points.',
      icon: Leaf,
      color: 'from-green-600 to-emerald-500'
    },
    {
      id: 'accessibility',
      title: 'Inclusive Mobility & Aids',
      desc: 'Wheelchair routing, audio guidelines, and colorblind toggles for a seamless fan experience.',
      icon: AccessIcon,
      color: 'from-cyan-600 to-blue-500'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Hero Section */}
      <div className={`relative rounded-3xl overflow-hidden p-6 md:p-12 ${
        darkMode ? 'bg-gradient-to-br from-blue-950 via-slate-900 to-purple-950' : 'bg-gradient-to-br from-blue-100 via-white to-purple-100'
      } border border-blue-500/10 shadow-2xl`}>
        {/* Glow vector backdrops */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
              <Trophy className="w-4.5 h-4.5 animate-bounce" /> WORLD CUP 2026 OFFICIAL STADIUM ASSISTANT
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-outfit tracking-tight leading-none">
              Welcome to the <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-yellow-400 bg-clip-text text-transparent">
                Future of Fan Support
              </span>
            </h1>

            <p className="text-sm md:text-base leading-relaxed opacity-85">
              Navigate seamlessly, avoid congestion, order nearby stadium items, and receive real-time updates in 9 languages with our AI Assistant.
            </p>

            {/* Stadium Preference Selector */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <div className="flex-1 max-w-sm relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
                <select
                  value={favoriteStadium}
                  onChange={(e) => setFavoriteStadium(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs font-bold border transition-all ${
                    darkMode ? 'bg-slate-900/80 border-white/10 text-white' : 'bg-white border-black/10 text-slate-800'
                  } focus:border-purple-500 focus:outline-none`}
                >
                  {stadiumsList.map(stad => (
                    <option key={stad} value={stad}>{stad}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => setCurrentPage('assistant')}
                className="py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs tracking-wider uppercase transition-all shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2"
              >
                <Bot className="w-4 h-4" /> Ask AI Assistant
              </button>
            </div>
          </div>

          {/* High-Fidelity Stadium SVG Illustration */}
          <div className="flex justify-center">
            <svg 
              viewBox="0 0 500 450" 
              className="w-full max-w-[420px] drop-shadow-[0_0_30px_rgba(59,130,246,0.25)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Outer Glow */}
              <defs>
                <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="stadiumWall" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="50%" stopColor="#7e22ce" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>
                <linearGradient id="pitchGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
              </defs>

              {/* Background Glow */}
              <ellipse cx="250" cy="225" rx="200" ry="180" fill="url(#glow)" />

              {/* Outer Stadium Ring */}
              <ellipse cx="250" cy="220" rx="190" ry="140" fill="none" stroke="url(#stadiumWall)" strokeWidth="15" />
              
              {/* Mid Stands Layer */}
              <ellipse cx="250" cy="220" rx="160" ry="115" fill="none" stroke="#4f46e5" strokeWidth="10" opacity="0.6" />
              <ellipse cx="250" cy="220" rx="130" ry="90" fill="none" stroke="#8b5cf6" strokeWidth="8" opacity="0.8" />

              {/* Pitch Rim */}
              <ellipse cx="250" cy="220" rx="100" ry="65" fill="none" stroke="#ca8a04" strokeWidth="3" />

              {/* The Football Pitch (Emerald Green) */}
              <ellipse cx="250" cy="220" rx="94" ry="59" fill="url(#pitchGrad)" />

              {/* Pitch Line Markings */}
              <ellipse cx="250" cy="220" rx="47" ry="29.5" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6" />
              <line x1="250" y1="161" x2="250" y2="279" stroke="white" strokeWidth="1.5" opacity="0.6" />
              <circle cx="250" cy="220" r="12" fill="none" stroke="white" strokeWidth="1.5" opacity="0.6" />

              {/* Pitch Goalposts */}
              <rect x="156" y="212" width="4" height="16" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7" />
              <rect x="340" y="212" width="4" height="16" fill="none" stroke="white" strokeWidth="1.5" opacity="0.7" />

              {/* Stadium Canopy Arch structure */}
              <path d="M 60 220 A 190 140 0 0 1 440 220" fill="none" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
              <path d="M 60 220 A 190 160 0 0 1 440 220" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

              {/* Fan Seats Pixels */}
              {[...Array(24)].map((_, i) => {
                const angle = (i * 15 * Math.PI) / 180;
                const rx = 145;
                const ry = 100;
                const cx = 250 + rx * Math.cos(angle);
                const cy = 220 + ry * Math.sin(angle);
                return (
                  <circle 
                    key={i} 
                    cx={cx} 
                    cy={cy} 
                    r={i % 3 === 0 ? "3" : "2"} 
                    fill={i % 2 === 0 ? "#60a5fa" : "#c084fc"} 
                    className="animate-pulse" 
                    style={{ animationDelay: `${i * 150}ms` }} 
                  />
                );
              })}

              {/* Match Score Indicator Overlay */}
              <g transform="translate(180, 20)">
                <rect x="0" y="0" width="140" height="35" rx="10" fill="#0f172a" stroke="#ffffff20" strokeWidth="1" />
                <text x="25" y="22" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="Outfit">USA</text>
                <text x="65" y="23" fill="#fbbf24" fontSize="12" fontWeight="black" fontFamily="Outfit">1 - 1</text>
                <text x="95" y="22" fill="#ffffff" fontSize="11" fontWeight="bold" fontFamily="Outfit">ENG</text>
              </g>

              {/* Floating AI Hub Icon */}
              <g transform="translate(230, 195)" className="animate-bounce" style={{ animationDuration: '4s' }}>
                <circle cx="20" cy="20" r="22" fill="#a855f7" className="animate-ping" opacity="0.2" />
                <circle cx="20" cy="20" r="18" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2" />
                <text x="12" y="25" fill="#fde047" fontSize="16">🤖</text>
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Live Match Widget Ticker */}
      <LiveMatchWidget darkMode={darkMode} />

      {/* Statistics Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Fans at MetLife', val: stats.activeUsers.toLocaleString(), desc: 'Direct App Sync' },
          { label: 'Volunteers On Duty', val: stats.volunteersOnDuty.toLocaleString(), desc: 'Incident-ready' },
          { label: 'Carbon Offset (kg CO2)', val: stats.co2Saved.toLocaleString(), desc: 'Green Travel Reward' },
          { label: 'Avg Gate Wait Time', val: `${stats.avgWaitTime} Min`, desc: 'Direct Queue Analytics' }
        ].map((stat, idx) => (
          <div 
            key={idx} 
            className={`p-5 rounded-2xl ${
              darkMode ? 'glass' : 'glass-light'
            } border border-white/5 flex flex-col justify-between`}
          >
            <span className="text-[10px] uppercase font-bold tracking-wider opacity-75">{stat.label}</span>
            <span className="text-2xl md:text-3xl font-black font-outfit text-fifa-gradient my-1.5">{stat.val}</span>
            <span className="text-[10px] text-gray-500 font-semibold">{stat.desc}</span>
          </div>
        ))}
      </div>

      {/* AI Assistant Intro Pitch */}
      <div className={`p-6 md:p-8 rounded-2xl ${
        darkMode ? 'glass' : 'glass-light'
      } border border-purple-500/20 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="w-16 h-16 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center text-3xl shrink-0">
          🤖
        </div>
        <div className="space-y-2 flex-1">
          <h3 className="text-lg font-extrabold font-outfit">Meet the Generative AI assistant</h3>
          <p className="text-xs leading-relaxed opacity-85">
            Powered by modern large language models, the Stadium AI Assistant answers real-time questions, interprets PA announcements, recommends menu options, and assists during emergencies. Accessible in English, Spanish, Arabic, Hindi, Japanese, and more.
          </p>
        </div>
        <button
          onClick={() => setCurrentPage('assistant')}
          className="py-2.5 px-5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-extrabold text-xs tracking-wider uppercase transition-all shrink-0 shadow-md"
        >
          Launch Chat
        </button>
      </div>

      {/* Features Cards Grid */}
      <div className="space-y-4">
        <div className="text-center md:text-left">
          <h2 className="text-xl md:text-2xl font-black font-outfit">Explore Connected Stadium Services</h2>
          <p className="text-xs opacity-75">Instant modules built to streamline your tournament day experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map(feat => {
            const Icon = feat.icon;
            return (
              <div 
                key={feat.id} 
                onClick={() => setCurrentPage(feat.id)}
                className={`p-6 rounded-2xl ${
                  darkMode ? 'glass' : 'glass-light'
                } border border-white/5 cursor-pointer glass-card-hover group relative`}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${feat.color} text-white flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-extrabold text-sm mb-1.5 font-outfit group-hover:text-blue-400 transition-colors">
                  {feat.title}
                </h4>
                <p className="text-xs leading-relaxed opacity-80">{feat.desc}</p>
                <div className="absolute bottom-4 right-4 text-xs font-bold text-blue-400/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  Open &rarr;
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
