import React, { useState } from 'react';
import { 
  Leaf, Droplet, Trash2, Award, Zap, CheckCircle2, 
  MapPin, Gift, Trophy 
} from 'lucide-react';
import { SustainabilityStation } from '../types';

interface SustainabilityProps {
  darkMode: boolean;
}

const STATIONS: SustainabilityStation[] = [
  { id: 'st-1', name: 'Aisle 114 Water Refill Hub', type: 'refill', distance: '40 meters', status: 'Available' },
  { id: 'st-2', name: 'Aisle 112 Smart Recycling Bin', type: 'bin', distance: '60 meters', status: 'Available' },
  { id: 'st-3', name: 'Aisle 116 Water Refill Hub', type: 'refill', distance: '110 meters', status: 'Maintenance' },
  { id: 'st-4', name: 'Outer Plaza West Recycling Station', type: 'bin', distance: '150 meters', status: 'Full' },
  { id: 'st-5', name: 'Gate C Entrance Eco Bin', type: 'bin', distance: '120 meters', status: 'Available' }
];

export const Sustainability: React.FC<SustainabilityProps> = ({ darkMode }) => {
  const [stations, setStations] = useState<SustainabilityStation[]>(STATIONS);
  const [personalPoints, setPersonalPoints] = useState(320);
  const [refillCount, setRefillCount] = useState(2);

  const performRefill = () => {
    setRefillCount(prev => prev + 1);
    setPersonalPoints(prev => prev + 50);
    alert("💧 Refill Registered! +50 Eco Points added to your ticket wallet.");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Available': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'Full': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'Maintenance': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      default: return 'text-gray-400 bg-white/5 border-white/5';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      {/* Eco Wallet & Stats */}
      <div className="lg:col-span-1 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-emerald-500/20 relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Eco Ticket Wallet</h3>
          </div>

          <div className="text-center py-4 bg-white/5 rounded-xl border border-white/5 mb-4">
            <span className="text-[10px] text-gray-400 block uppercase font-bold">Total Green Points</span>
            <span className="text-4xl font-black text-emerald-400 font-outfit my-1.5 inline-block">{personalPoints}</span>
            <span className="text-[10px] text-gray-500 block">Redeemable for food & drinks</span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="opacity-80">Water Refills Today:</span>
              <span className="font-bold text-white">{refillCount} Refills</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="opacity-80">Estimated CO2 Saved:</span>
              <span className="font-bold text-emerald-400">1.8 kg CO2</span>
            </div>
            <button
              onClick={performRefill}
              className="w-full mt-2 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md"
            >
              Log Water Refill (+50 pts)
            </button>
          </div>
        </div>

        {/* Eco Rewards Redeemable list */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <Gift className="w-4.5 h-4.5 text-yellow-500" />
            <h3 className="font-extrabold text-xs font-outfit uppercase tracking-wider">Redeem Rewards</h3>
          </div>
          <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
            Spend your Eco Points on sustainable stadium merch and healthy refreshments.
          </p>

          <div className="space-y-2">
            {[
              { item: 'Recycled Commemorative Cup', cost: 200, icon: '🥤' },
              { item: 'Gluten-Free Veggie Wrap Combo', cost: 450, icon: '🌯' },
              { item: 'Organic Cotton Scarf discount', cost: 150, icon: '🧣' }
            ].map((rew, idx) => (
              <div 
                key={idx}
                className="p-2.5 rounded-lg bg-white/5 border border-white/5 flex items-center justify-between text-xs font-medium"
              >
                <span className="flex items-center gap-1.5">
                  <span>{rew.icon}</span>
                  <span className="text-[11px] truncate max-w-[130px]">{rew.item}</span>
                </span>
                <button
                  disabled={personalPoints < rew.cost}
                  onClick={() => {
                    setPersonalPoints(prev => prev - rew.cost);
                    alert(`Claimed: ${rew.item}! Voucher code sent to inbox.`);
                  }}
                  className={`px-3 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${
                    personalPoints >= rew.cost
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white/5 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {rew.cost} Pts
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Center panel: Refill station finder & Tips */}
      <div className="lg:col-span-2 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <Droplet className="w-5 h-5 text-blue-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Refill & Recycling Points</h3>
          </div>
          <p className="text-[10px] text-gray-400 mb-4 leading-relaxed">
            Locate nearest bottle hydration columns and recycling bins. Bring your own flask to avoid single-use plastics.
          </p>

          <div className="space-y-3">
            {stations.map(station => (
              <div 
                key={station.id}
                className="p-3 rounded-xl bg-slate-900/40 border border-white/5 flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {station.type === 'refill' ? '💧' : '♻️'}
                  </span>
                  <div>
                    <h5 className="font-bold text-xs font-outfit text-white">{station.name}</h5>
                    <span className="text-[9px] text-gray-500 font-bold block mt-0.5 uppercase flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-purple-400" /> {station.distance} away
                    </span>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${getStatusBadge(station.status)}`}>
                  {station.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Green Tips */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-emerald-500/20`}>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-emerald-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">AI Eco-Stadium Insights</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1">
              <span className="font-bold text-[10px] text-emerald-400 block uppercase">1. Reusable Water Bottles</span>
              <p className="text-[10.5px] leading-relaxed opacity-85">
                MetLife Stadium features 48 smart drinking fountains. Bringing a reusable flask saves plastic and keeps lines short.
              </p>
            </div>

            <div className="p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-1">
              <span className="font-bold text-[10px] text-emerald-400 block uppercase">2. Waste Categorization</span>
              <p className="text-[10.5px] leading-relaxed opacity-85">
                Food wrappers are 100% compostable. Dispose items in green bins. Red bins are designated for non-recyclable products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
