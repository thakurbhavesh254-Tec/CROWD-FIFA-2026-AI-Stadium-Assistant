import React, { useState } from 'react';
import { 
  Search, Navigation as NavIcon, MapPin, Eye, Compass, 
  Map, Bookmark, BookmarkCheck, History, ArrowRight 
} from 'lucide-react';
import { StadiumLocation, LocationType } from '../types';

interface NavigationProps {
  darkMode: boolean;
  bookmarks: string[];
  toggleBookmark: (item: string) => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
}

const STADIUM_LOCATIONS: StadiumLocation[] = [
  { id: 'loc-seat', name: 'Section 114, Row F, Seat 14', type: 'seat', x: 280, y: 290, level: 'L1', description: 'East stands, lower tier, close to Aisle 12.' },
  { id: 'loc-food', name: 'NYC Halal Food Court', type: 'food', x: 210, y: 290, level: 'L1', description: 'Hot falafels, gyros, and vegan wraps behind Section 115.' },
  { id: 'loc-washroom', name: 'Family & Gender-Neutral Washrooms', type: 'washroom', x: 160, y: 250, level: 'L1', description: 'Equipped with baby changing units behind Section 112.' },
  { id: 'loc-medical', name: 'First Aid & Medical Room 3', type: 'medical', x: 120, y: 180, level: 'L1', description: 'Emergency trauma support, bandages, and basic medical aid.' },
  { id: 'loc-parking', name: 'Parking Lot P3 (EV Chargers)', type: 'parking', x: 420, y: 380, level: 'L2', description: 'North parking terminal with EV Charging stalls.' },
  { id: 'loc-exit', name: 'Primary Exit Portal West', type: 'exit', x: 250, y: 370, level: 'L1', description: 'Direct escape route toward train and bus depots.' },
  { id: 'loc-gate', name: 'Gate C (Low Wait)', type: 'gate', x: 350, y: 330, level: 'L1', description: 'Main Gate with fast-access ticketing lanes.' },
  { id: 'loc-merch', name: 'FIFA 2026 Official Megastore', type: 'merchandise', x: 320, y: 210, level: 'L2', description: 'Event jerseys, scarves, keychains, and souvenir cups.' },
  { id: 'loc-vip', name: 'Presidential Club VIP Suite', type: 'vip', x: 250, y: 140, level: 'L3', description: 'Private boxes and executive lounges for club members.' },
  { id: 'loc-prayer', name: 'Interfaith Prayer Room', type: 'prayer', x: 190, y: 150, level: 'L2', description: 'Quiet multi-faith prayer area with washing stations.' },
  { id: 'loc-charging', name: 'PowerHub Mobile Charging Bar', type: 'charging', x: 380, y: 270, level: 'L1', description: 'Fast USB outlets and secured charging lockers.' }
];

export const Navigation: React.FC<NavigationProps> = ({
  darkMode,
  bookmarks,
  toggleBookmark,
  recentSearches,
  addRecentSearch
}) => {
  const [selectedLoc, setSelectedLoc] = useState<StadiumLocation | null>(STADIUM_LOCATIONS[0]);
  const [filterType, setFilterType] = useState<LocationType | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLevel, setActiveLevel] = useState<'L1' | 'L2' | 'L3'>('L1');

  const filteredLocations = STADIUM_LOCATIONS.filter(loc => {
    const matchesFilter = filterType === 'all' || loc.type === filterType;
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          loc.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const selectLocation = (loc: StadiumLocation) => {
    setSelectedLoc(loc);
    setActiveLevel(loc.level);
    addRecentSearch(loc.name);
  };

  // Predefined start location (GATE C Entry)
  const startLoc = { x: 350, y: 330 };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      {/* Search & Location Hub */}
      <div className="lg:col-span-1 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-4">
            <Compass className="w-5 h-5 text-blue-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Waypoint Finder</h3>
          </div>

          {/* Search bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search seat, food, gate..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-xs border focus:outline-none transition-all ${
                darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-blue-500' : 'bg-white border-black/10 focus:border-blue-500'
              }`}
            />
          </div>

          {/* Location Filters */}
          <div className="flex gap-1.5 overflow-x-auto pb-2.5 mb-3 border-b border-white/5 scrollbar-thin">
            {(['all', 'seat', 'food', 'washroom', 'medical', 'gate', 'merchandise', 'vip', 'prayer', 'charging'] as const).map(type => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all shrink-0 ${
                  filterType === type 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Locations List */}
          <div className="space-y-2 max-h-[35vh] overflow-y-auto pr-1">
            {filteredLocations.map(loc => (
              <div
                key={loc.id}
                onClick={() => selectLocation(loc)}
                className={`p-3 rounded-xl cursor-pointer transition-all border flex items-center justify-between group ${
                  selectedLoc?.id === loc.id
                    ? 'bg-blue-600/15 border-blue-500/40 text-blue-400'
                    : 'bg-white/5 border-transparent text-gray-300 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">
                    {loc.type === 'seat' ? '🎟️' : loc.type === 'food' ? '🍔' : loc.type === 'washroom' ? '🚻' : loc.type === 'medical' ? '🏥' : loc.type === 'parking' ? '🚗' : loc.type === 'exit' ? '🚪' : loc.type === 'gate' ? '🚪' : loc.type === 'merchandise' ? '🛍️' : loc.type === 'vip' ? '👑' : loc.type === 'prayer' ? '🛐' : '⚡'}
                  </span>
                  <div>
                    <h5 className="font-bold text-xs font-outfit">{loc.name}</h5>
                    <span className="text-[9px] text-gray-500 font-bold uppercase">Level {loc.level}</span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleBookmark(loc.name);
                  }}
                  className="p-1.5 rounded-lg bg-white/5 text-gray-400 hover:text-white transition-all shrink-0"
                >
                  {bookmarks.includes(loc.name) ? (
                    <BookmarkCheck className="w-3.5 h-3.5 text-yellow-500" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Location Guidance */}
        {selectedLoc && (
          <div className={`p-5 rounded-2xl ${darkMode ? 'glass animate-fade-in' : 'glass-light animate-fade-in'} border border-blue-500/20`}>
            <span className="text-[9px] uppercase font-black text-blue-400 tracking-wider">AI NAV ROUTING ACTIVE</span>
            <h4 className="font-extrabold text-sm mt-1.5 mb-1 font-outfit flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-500" /> {selectedLoc.name}
            </h4>
            <p className="text-[11px] leading-relaxed opacity-85 mb-3">{selectedLoc.description}</p>
            
            <div className="border-t border-white/5 pt-3 text-[11px] space-y-2">
              <span className="font-bold block uppercase text-[9px] text-gray-500">Shortest Route Instructions (Gate C to Destination)</span>
              
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold text-[9px]">1</div>
                <span className="opacity-90">Exit Ticketing lobby at Gate C and walk forward 20 meters.</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold text-[9px]">2</div>
                <span className="opacity-90">
                  {selectedLoc.level === 'L1' 
                    ? 'Take Aisle Corridor 12 (Right side) to Level 1 lobby.' 
                    : `Proceed toward Escalator East, go up to Level ${selectedLoc.level.substring(1)}.`
                  }
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center font-bold text-[9px]">3</div>
                <span className="opacity-90">Your destination is on the right, visual marker displays green logo.</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Stadium Map */}
      <div className="lg:col-span-2 flex flex-col h-[70vh] rounded-3xl overflow-hidden border border-white/5 shadow-2xl relative">
        {/* Map Header */}
        <div className={`p-4 ${darkMode ? 'bg-slate-900 border-b border-white/10' : 'bg-white border-b border-black/10'} flex items-center justify-between`}>
          <div className="flex items-center gap-2">
            <Map className="w-5 h-5 text-blue-400" />
            <div>
              <span className="font-extrabold text-xs font-outfit uppercase tracking-wider block">Interactive Stadium Layout</span>
              <span className="text-[9px] text-gray-500 font-bold uppercase">Dynamic Route Overlay</span>
            </div>
          </div>

          {/* Level Switcher */}
          <div className="flex bg-white/5 p-1 rounded-lg">
            {(['L1', 'L2', 'L3'] as const).map(lvl => (
              <button
                key={lvl}
                onClick={() => setActiveLevel(lvl)}
                className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase transition-all ${
                  activeLevel === lvl 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Level {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* The SVG Canvas Map */}
        <div className="flex-1 bg-slate-950 flex items-center justify-center relative overflow-hidden p-6">
          {/* Decorative Maps Grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
          
          <svg
            viewBox="0 0 500 400"
            className="w-full h-full max-w-[450px] relative z-10"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer perimeter fence */}
            <ellipse cx="250" cy="200" rx="200" ry="160" fill="none" stroke="#ffffff10" strokeWidth="2" strokeDasharray="5,5" />
            
            {/* Stadium Main Outer Ring */}
            <ellipse 
              cx="250" 
              cy="200" 
              rx="180" 
              ry="130" 
              fill={darkMode ? "#090d1a" : "#f1f5f9"} 
              stroke="#2563eb" 
              strokeWidth="5" 
            />

            {/* Stadium Level Rings - dotted */}
            <ellipse cx="250" cy="200" rx="150" ry="105" fill="none" stroke="#7e22ce" strokeWidth="2" strokeDasharray="3,3" opacity="0.4" />
            <ellipse cx="250" cy="200" rx="120" ry="80" fill="none" stroke="#7e22ce" strokeWidth="2" strokeDasharray="3,3" opacity="0.6" />

            {/* Central Football Pitch */}
            <rect x="175" y="150" width="150" height="100" rx="4" fill="#047857" stroke="#ca8a04" strokeWidth="2" />
            <line x1="250" y1="150" x2="250" y2="250" stroke="white" strokeWidth="1" opacity="0.5" />
            <circle cx="250" cy="200" r="15" fill="none" stroke="white" strokeWidth="1" opacity="0.5" />

            {/* Render Waypoints as pulsing circles */}
            {STADIUM_LOCATIONS.map(loc => {
              const isSelected = selectedLoc?.id === loc.id;
              const isCurrentLvl = loc.level === activeLevel;
              return (
                <g key={loc.id} opacity={isCurrentLvl ? 1 : 0.2}>
                  {isSelected && (
                    <circle 
                      cx={loc.x} 
                      cy={loc.y} 
                      r="16" 
                      fill="#a855f7" 
                      className="animate-ping" 
                      opacity="0.15" 
                    />
                  )}
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={isSelected ? "7" : "5"}
                    fill={isSelected ? "#a855f7" : loc.type === 'gate' ? "#3b82f6" : "#64748b"}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="cursor-pointer transition-all hover:scale-125"
                    onClick={() => setSelectedLoc(loc)}
                  />
                  {/* Tooltip labels for selected */}
                  {isSelected && (
                    <g transform={`translate(${loc.x - 50}, ${loc.y - 25})`}>
                      <rect x="0" y="0" width="100" height="18" rx="4" fill="#0f172a" stroke="#a855f7" strokeWidth="1" />
                      <text x="50" y="12" fill="#a855f7" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="Outfit">
                        {loc.type.toUpperCase()}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Start Location Node (Your Location - GATE C) */}
            <g>
              <circle cx={startLoc.x} cy={startLoc.y} r="14" fill="#ef4444" className="animate-ping" opacity="0.2" />
              <circle cx={startLoc.x} cy={startLoc.y} r="6" fill="#ef4444" stroke="#ffffff" strokeWidth="1.5" />
              <g transform={`translate(${startLoc.x - 30}, ${startLoc.y + 15})`}>
                <rect x="0" y="0" width="60" height="14" rx="4" fill="#0f172a" stroke="#ef4444" strokeWidth="1" />
                <text x="30" y="10" fill="#ef4444" fontSize="7" fontWeight="bold" textAnchor="middle" fontFamily="Outfit">YOU (GATE C)</text>
              </g>
            </g>

            {/* Routing Line (Drawn if selected location is on the active level) */}
            {selectedLoc && selectedLoc.level === activeLevel && (
              <path
                d={`M ${startLoc.x} ${startLoc.y} L ${selectedLoc.x} ${selectedLoc.y}`}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="3.5"
                strokeDasharray="6,4"
                className="animate-route"
                style={{ strokeDashoffset: 100 }}
              />
            )}
          </svg>

          {/* Quick Stats Overlay (Floating HUD) */}
          <div className="absolute bottom-4 left-4 p-3 rounded-xl bg-slate-900/90 border border-white/10 text-[10px] space-y-1.5 z-20 pointer-events-none glow-blue">
            <span className="font-bold uppercase tracking-wider block text-blue-400">Route Telemetry</span>
            <div className="flex justify-between gap-6">
              <span>Estimated Time:</span>
              <span className="font-extrabold text-white">~3 Mins</span>
            </div>
            <div className="flex justify-between gap-6">
              <span>Distance:</span>
              <span className="font-extrabold text-white">124 Meters</span>
            </div>
            <div className="flex justify-between gap-6">
              <span>Obstacles:</span>
              <span className="font-extrabold text-emerald-400">Clear Path</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
