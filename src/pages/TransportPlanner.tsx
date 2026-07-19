import React, { useState } from 'react';
import { 
  Bus, Train, Car, Navigation, ShieldCheck, HelpCircle, 
  MapPin, Coins, Zap, Leaf, Bike, Footprints 
} from 'lucide-react';
import { TransportOption } from '../types';

interface TransportProps {
  darkMode: boolean;
}

const TRANSPORT_OPTIONS: TransportOption[] = [
  {
    id: 'tr-metro',
    mode: 'Metro',
    time: 25,
    cost: 2.75,
    carbon: 0.4,
    traffic: 'Clear',
    ecoScore: 95,
    isRecommended: true,
    recommendationReason: '🌟 Smartest Choice: Avoid stadium road closures and save 85% carbon emissions.'
  },
  {
    id: 'tr-bus',
    mode: 'Bus',
    time: 35,
    cost: 2.00,
    carbon: 1.1,
    traffic: 'Moderate',
    ecoScore: 88,
    isRecommended: false
  },
  {
    id: 'tr-rideshare',
    mode: 'Rideshare',
    time: 45,
    cost: 32.50,
    carbon: 6.8,
    traffic: 'Heavy',
    ecoScore: 35,
    isRecommended: false
  },
  {
    id: 'tr-taxi',
    mode: 'Taxi',
    time: 50,
    cost: 45.00,
    carbon: 7.2,
    traffic: 'Gridlock',
    ecoScore: 28,
    isRecommended: false
  },
  {
    id: 'tr-cycling',
    mode: 'Cycling',
    time: 15,
    cost: 0.00,
    carbon: 0.0,
    traffic: 'Clear',
    ecoScore: 100,
    isRecommended: false
  },
  {
    id: 'tr-walking',
    mode: 'Walking',
    time: 30,
    cost: 0.00,
    carbon: 0.0,
    traffic: 'Clear',
    ecoScore: 100,
    isRecommended: false
  }
];

export const TransportPlanner: React.FC<TransportProps> = ({ darkMode }) => {
  const [transitOptions, setTransitOptions] = useState<TransportOption[]>(TRANSPORT_OPTIONS);
  const [startPoint, setStartPoint] = useState('Secaucus Junction, NJ');
  const [endPoint, setEndPoint] = useState('MetLife Stadium, Gate C');
  const [showCalculator, setShowCalculator] = useState(false);
  const [calcDistance, setCalcDistance] = useState(12); // miles

  const getTrafficColor = (traffic: string) => {
    switch (traffic) {
      case 'Clear': return 'text-emerald-400';
      case 'Moderate': return 'text-yellow-400';
      case 'Heavy': return 'text-orange-400';
      case 'Gridlock': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getEcoScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (score >= 70) return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
    return 'text-red-400 bg-red-500/10 border-red-500/20';
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'Metro': return <Train className="w-5 h-5" />;
      case 'Bus': return <Bus className="w-5 h-5" />;
      case 'Rideshare': return <Car className="w-5 h-5" />;
      case 'Taxi': return <Car className="w-5 h-5" />;
      case 'Cycling': return <Bike className="w-5 h-5" />;
      case 'Walking': return <Footprints className="w-5 h-5" />;
      default: return <Navigation className="w-5 h-5" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      {/* Route Selector & AI Advisor */}
      <div className="lg:col-span-1 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-4">
            <Navigation className="w-5 h-5 text-blue-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Transit Planner</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Departure Point</label>
              <input
                type="text"
                value={startPoint}
                onChange={(e) => setStartPoint(e.target.value)}
                className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none transition-all ${
                  darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-blue-500' : 'bg-white border-black/10 focus:border-blue-500'
                }`}
              />
            </div>
            <div>
              <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Destination</label>
              <input
                type="text"
                value={endPoint}
                disabled
                className="w-full p-2.5 rounded-xl text-xs border bg-white/5 border-white/10 text-gray-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* AI Transit Advice */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-purple-500/20`}>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">AI Route Recommendation</h3>
          </div>
          
          <div className="space-y-3 text-xs leading-relaxed">
            <p className="opacity-90">
              Stadium roads are subject to **heavy traffic closures** starting 3 hours before kickoff. Driving private vehicles or taking rideshares is discouraged as parking Lot P1 is full.
            </p>
            <div className="p-3 bg-purple-600/10 border border-purple-500/30 rounded-xl space-y-1">
              <span className="font-extrabold text-[10px] text-purple-400 uppercase">Recommended Transit Route</span>
              <p className="text-[11px] leading-relaxed opacity-95">
                Take the **MetLife Express Train** from Secaucus Junction. Journey time is just 25 minutes, bypasses road checkpoints completely, and drops you 100 meters from **Gate C**.
              </p>
            </div>
          </div>
        </div>

        {/* Carbon Offset Calculator */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <button 
            onClick={() => setShowCalculator(!showCalculator)}
            className="w-full flex items-center justify-between text-xs font-bold font-outfit uppercase tracking-wider text-emerald-400"
          >
            <span className="flex items-center gap-1.5"><Leaf className="w-4 h-4" /> Carbon Offset Calculator</span>
            <span>{showCalculator ? 'Hide' : 'Show'}</span>
          </button>
          
          {showCalculator && (
            <div className="mt-3.5 pt-3.5 border-t border-white/5 space-y-3.5 text-xs">
              <p className="text-[10px] text-gray-400 leading-relaxed">
                Estimate how much carbon emissions you prevent by switching to transit options.
              </p>
              <div>
                <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Estimated Journey Distance (Miles)</label>
                <input
                  type="number"
                  value={calcDistance}
                  onChange={(e) => setCalcDistance(Math.max(1, parseInt(e.target.value) || 1))}
                  className={`w-full p-2 rounded-lg text-xs border focus:outline-none transition-all ${
                    darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-blue-500' : 'bg-white border-black/10 focus:border-blue-500'
                  }`}
                />
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 grid grid-cols-2 gap-3 text-center">
                <div>
                  <span className="text-[9px] text-gray-400 block uppercase font-bold">Rideshare CO2</span>
                  <span className="font-extrabold text-sm text-red-400">{(calcDistance * 0.4).toFixed(1)} kg</span>
                </div>
                <div>
                  <span className="text-[9px] text-gray-400 block uppercase font-bold">Metro CO2</span>
                  <span className="font-extrabold text-sm text-emerald-400">{(calcDistance * 0.03).toFixed(1)} kg</span>
                </div>
                <div className="col-span-2 border-t border-white/5 pt-2 text-[10px] text-yellow-400 font-bold">
                  🍀 You offset {((calcDistance * 0.4) - (calcDistance * 0.03)).toFixed(1)} kg of CO2!
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Transit Options Comparison List */}
      <div className="lg:col-span-2 space-y-4">
        {transitOptions.map(opt => (
          <div 
            key={opt.id}
            className={`p-4 rounded-2xl border transition-all relative overflow-hidden ${
              opt.isRecommended 
                ? 'bg-purple-600/10 border-purple-500/40 glow-purple' 
                : 'bg-slate-900/40 border-white/5'
            }`}
          >
            {opt.isRecommended && (
              <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-600 to-indigo-600 text-white font-extrabold text-[8px] uppercase tracking-wider px-3.5 py-1 rounded-bl-xl shadow-md">
                AI SMART ROUTE
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3.5">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  opt.isRecommended 
                    ? 'bg-purple-600 text-white shadow-md' 
                    : 'bg-white/5 text-gray-300'
                }`}>
                  {getModeIcon(opt.mode)}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm font-outfit text-white flex items-center gap-2">
                    {opt.mode}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-bold block mt-0.5 uppercase">
                    Traffic: <strong className={getTrafficColor(opt.traffic)}>{opt.traffic}</strong>
                  </span>
                </div>
              </div>

              {/* Transit Details Grid */}
              <div className="grid grid-cols-4 gap-4 text-center shrink-0">
                <div>
                  <span className="text-[8px] text-gray-500 block uppercase font-bold">Time</span>
                  <span className="font-black text-xs text-white">{opt.time} Mins</span>
                </div>
                <div>
                  <span className="text-[8px] text-gray-500 block uppercase font-bold">Ticket</span>
                  <span className="font-black text-xs text-white">
                    {opt.cost === 0 ? 'Free' : `$${opt.cost.toFixed(2)}`}
                  </span>
                </div>
                <div>
                  <span className="text-[8px] text-gray-500 block uppercase font-bold">Carbon</span>
                  <span className="font-black text-xs text-white">{opt.carbon} kg</span>
                </div>
                <div>
                  <span className="text-[8px] text-gray-500 block uppercase font-bold">Eco Score</span>
                  <span className={`px-2 py-0.5 rounded-md font-bold text-[9px] border ${getEcoScoreColor(opt.ecoScore)}`}>
                    {opt.ecoScore}
                  </span>
                </div>
              </div>
            </div>

            {opt.recommendationReason && (
              <div className="mt-3.5 pt-3.5 border-t border-white/5 text-[11px] font-medium leading-relaxed text-purple-300">
                {opt.recommendationReason}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
