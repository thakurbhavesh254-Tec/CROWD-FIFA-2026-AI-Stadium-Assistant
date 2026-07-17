import React, { useState, useEffect } from 'react';
import { 
  Users, AlertTriangle, ShieldCheck, TrendingUp, Info, 
  MapPin, RefreshCw, Layers 
} from 'lucide-react';
import { GateCrowdStatus } from '../types';

interface CrowdProps {
  darkMode: boolean;
}

const INITIAL_GATES: GateCrowdStatus[] = [
  {
    id: 'g-a',
    gate: 'Gate A (West Transit Terminal)',
    density: 'Medium',
    waitingTime: 14,
    entryQueueSize: 98,
    exitQueueSize: 45,
    recommendation: 'Normal traffic. Preferred for shuttle bus arrivals.'
  },
  {
    id: 'g-b',
    gate: 'Gate B (Train Express Hub)',
    density: 'Critical',
    waitingTime: 28,
    entryQueueSize: 245,
    exitQueueSize: 188,
    recommendation: '🚨 Congested. Divert to Gate C or D to save 20 minutes.'
  },
  {
    id: 'g-c',
    gate: 'Gate C (South Plaza Entrance)',
    density: 'Low',
    waitingTime: 3,
    entryQueueSize: 18,
    exitQueueSize: 10,
    recommendation: 'Optimal entry point. Queue lines are clear.'
  },
  {
    id: 'g-d',
    gate: 'Gate D (North Lot Corridor)',
    density: 'Low',
    waitingTime: 5,
    entryQueueSize: 24,
    exitQueueSize: 15,
    recommendation: 'Fast entry. Ideal for Parking Lot P3 travelers.'
  },
  {
    id: 'g-e',
    gate: 'Gate E (VIP Lounge Entrance)',
    density: 'Medium',
    waitingTime: 10,
    entryQueueSize: 45,
    exitQueueSize: 28,
    recommendation: 'Secure lane. Normal check-in speeds.'
  }
];

export const CrowdIntelligence: React.FC<CrowdProps> = ({ darkMode }) => {
  const [gates, setGates] = useState<GateCrowdStatus[]>(INITIAL_GATES);
  const [activeTab, setActiveTab] = useState<'status' | 'heatmap'>('status');
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString());

  // Simulate live data fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setGates(prev => 
        prev.map(g => {
          // Keep Gate C as low and Gate B as high to demonstrate differences
          if (g.id === 'g-c') {
            const add = Math.random() > 0.6 ? 1 : -1;
            const newTime = Math.max(1, g.waitingTime + add);
            return { ...g, waitingTime: newTime, entryQueueSize: Math.max(5, g.entryQueueSize + add * 3) };
          }
          if (g.id === 'g-b') {
            const add = Math.random() > 0.4 ? 2 : -2;
            const newTime = Math.max(20, g.waitingTime + add);
            return { ...g, waitingTime: newTime, entryQueueSize: Math.max(150, g.entryQueueSize + add * 4) };
          }
          // Generic update
          const randTime = Math.max(2, g.waitingTime + (Math.random() > 0.5 ? 1 : -1));
          return {
            ...g,
            waitingTime: randTime,
            entryQueueSize: Math.max(10, g.entryQueueSize + (Math.random() > 0.5 ? 4 : -4))
          };
        })
      );
      setLastUpdated(new Date().toLocaleTimeString());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const getDensityColor = (density: string) => {
    switch (density) {
      case 'Low': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'High': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'Critical': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-gray-400 bg-white/5 border-white/5';
    }
  };

  const getDensityProgressColor = (density: string) => {
    switch (density) {
      case 'Low': return 'bg-emerald-500';
      case 'Medium': return 'bg-yellow-500';
      case 'High': return 'bg-orange-500';
      case 'Critical': return 'bg-red-500 animate-pulse';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      {/* Left panel: Live gate counters */}
      <div className="lg:col-span-2 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Gate Queue Analytics</h3>
            </div>
            <span className="text-[9px] text-gray-500 font-bold uppercase flex items-center gap-1">
              <RefreshCw className="w-3 h-3 animate-spin" /> Live Sync: {lastUpdated}
            </span>
          </div>

          <div className="flex bg-white/5 p-1 rounded-xl mb-4 max-w-xs">
            <button
              onClick={() => setActiveTab('status')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'status' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Gate Status
            </button>
            <button
              onClick={() => setActiveTab('heatmap')}
              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'heatmap' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Heatmap Overlay
            </button>
          </div>

          {activeTab === 'status' ? (
            <div className="space-y-4">
              {gates.map(gate => (
                <div 
                  key={gate.id}
                  className={`p-4 rounded-xl border border-white/5 bg-slate-900/40 relative overflow-hidden transition-all duration-300 ${
                    gate.density === 'Critical' ? 'border-red-500/20' : ''
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-extrabold text-xs font-outfit text-white">{gate.gate}</h4>
                      <span className="text-[10px] text-gray-400 block mt-0.5 font-medium">
                        Queue Size: {gate.entryQueueSize} entry / {gate.exitQueueSize} exit
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${getDensityColor(gate.density)}`}>
                      {gate.density}
                    </span>
                  </div>

                  {/* Progress bar representing wait time (out of 30 minutes max) */}
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-2.5">
                    <div 
                      className={`h-full transition-all duration-500 ${getDensityProgressColor(gate.density)}`}
                      style={{ width: `${Math.min(100, (gate.waitingTime / 30) * 100)}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-gray-400 font-bold uppercase">Estimated Wait Time</span>
                    <span className="font-black text-white text-xs">{gate.waitingTime} Minutes</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Crowd Heatmap Simulation Canvas */
            <div className="relative w-full h-[45vh] rounded-xl overflow-hidden bg-slate-950 flex flex-col justify-between p-4">
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
              
              {/* Stadium outline graphics overlay */}
              <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full p-6 opacity-30">
                <ellipse cx="200" cy="150" rx="150" ry="110" fill="none" stroke="#60a5fa" strokeWidth="2" />
                <ellipse cx="200" cy="150" rx="110" ry="80" fill="none" stroke="#7e22ce" strokeWidth="1.5" />
                <rect x="140" y="110" width="120" height="80" fill="none" stroke="#ca8a04" strokeWidth="1.5" />
              </svg>

              {/* Glowing Heatspots */}
              <div className="absolute top-[60px] left-[70px] w-20 h-20 rounded-full bg-yellow-500/20 blur-xl animate-pulse" /> {/* Gate A */}
              <div className="absolute bottom-[40px] left-[100px] w-28 h-28 bg-red-500/35 rounded-full blur-xl animate-pulse" /> {/* Gate B */}
              <div className="absolute bottom-[50px] right-[80px] w-12 h-12 bg-emerald-500/20 rounded-full blur-xl animate-pulse" /> {/* Gate C */}
              <div className="absolute top-[80px] right-[100px] w-16 h-16 bg-red-500/25 rounded-full blur-xl animate-pulse" /> {/* Food Stands */}

              <div className="z-10 flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase bg-slate-900/80 p-2 rounded-lg border border-white/5">
                <span>Critical Zones</span>
                <span className="text-red-400">Gate B Hub, Section 115 stands</span>
              </div>

              {/* Legends overlay */}
              <div className="z-10 bg-slate-900/90 p-3 rounded-lg border border-white/5 flex gap-4 justify-center items-center glow-blue text-[9px] font-bold">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                  <span>0-5m</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block" />
                  <span>5-15m</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" />
                  <span>15-25m</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
                  <span>25m+</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right panel: AI analysis recommendations */}
      <div className="lg:col-span-1 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">AI Operations Insights</h3>
          </div>
          <p className="text-[10px] text-gray-400 mb-4 leading-relaxed">
            Real-time analytics engine recommends routing changes and exit management adjustments to prevent bottlenecks.
          </p>

          <div className="space-y-3.5">
            {/* Warning Alert */}
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-xs space-y-1">
              <span className="font-extrabold text-[10px] text-red-400 flex items-center gap-1 uppercase">
                <AlertTriangle className="w-4 h-4 animate-bounce" /> Queue Overflow Warning
              </span>
              <p className="text-[11px] leading-relaxed opacity-85">
                <strong>Gate B</strong> trains arrived simultaneously. Check-in queue size has surged past 240. Egress speed is restricted.
              </p>
            </div>

            {/* AI Recommendation */}
            <div className="p-3 bg-blue-500/15 border border-blue-500/30 rounded-xl text-xs space-y-1.5">
              <span className="font-extrabold text-[10px] text-blue-400 flex items-center gap-1 uppercase">
                💡 Intelligent Routing Recommendation
              </span>
              <p className="text-[11px] leading-relaxed opacity-85">
                "Fans traveling from the subway station should walk via the South Connector walk path directly to **Gate C**. Walk time is 4 minutes, wait time is under 3 minutes."
              </p>
              <button 
                onClick={() => alert("Route loaded into Nav: Gate C via South Connector")}
                className="py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-[9px] uppercase transition-all tracking-wider"
              >
                Apply Nav Route
              </button>
            </div>

            {/* Evacuation Safe Route details */}
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs space-y-1">
              <span className="font-extrabold text-[10px] text-emerald-400 flex items-center gap-1 uppercase">
                <ShieldCheck className="w-4 h-4" /> Egress Clearance
              </span>
              <p className="text-[11px] leading-relaxed opacity-85">
                **Gate C** and **Gate D** corridors are clear of obstacles. These routes are designated as primary evacuation assembly pathways.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
