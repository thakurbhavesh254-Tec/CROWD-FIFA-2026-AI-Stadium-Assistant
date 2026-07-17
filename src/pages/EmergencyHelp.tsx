import React, { useState } from 'react';
import { 
  AlertTriangle, Phone, LifeBuoy, MapPin, ShieldAlert, 
  HelpCircle, Volume2, Flame, UserCheck 
} from 'lucide-react';

interface EmergencyProps {
  darkMode: boolean;
  voiceEnabled: boolean;
}

export const EmergencyHelp: React.FC<EmergencyProps> = ({ darkMode, voiceEnabled }) => {
  const [panicActive, setPanicActive] = useState(false);

  const triggerPanicButton = () => {
    const nextState = !panicActive;
    setPanicActive(nextState);
    if (nextState) {
      alert("⚠️ Emergency Distress Signal dispatched to Command Center. Security and medical personnel have been pinged with your seat Section 114 coordinates.");
      
      if (voiceEnabled && 'speechSynthesis' in window) {
        const announcement = "Attention. Emergency distress signal activated. Security staff are responding to your location. Please proceed towards Exit Corridor 3 behind Section 112.";
        const utterance = new SpeechSynthesisUtterance(announcement);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const emergencyContacts = [
    { title: 'Stadium Safety Command', phone: '+1 (800) 555-0199', desc: 'Central logistics dispatch' },
    { title: 'First-Aid Medical Desk', phone: '+1 (800) 555-0112', desc: 'Concourse medical triage' },
    { title: 'Fire & Egress Control', phone: '+1 (800) 555-0155', desc: 'Evacuation guidelines' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      {/* Panic Trigger Button */}
      <div className="lg:col-span-1 flex flex-col justify-between p-6 rounded-3xl bg-red-950/20 border border-red-500/30 shadow-xl relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="space-y-4">
          <span className="text-[10px] uppercase font-black text-red-500 tracking-widest block">One-Click Panic Alarm</span>
          <p className="text-xs text-gray-400 leading-relaxed">
            In case of active fires, medical collapse, or security danger, click the button to ping first responders instantly.
          </p>
        </div>

        {/* Circular Panic Button */}
        <div className="my-8 flex justify-center">
          <button
            onClick={triggerPanicButton}
            className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 shadow-2xl transition-all select-none outline-none ${
              panicActive 
                ? 'bg-red-600 border-red-400 text-white scale-95 shadow-[0_0_40px_rgba(239,68,68,0.6)] animate-pulse' 
                : 'bg-gradient-to-br from-red-800 to-red-950 border-red-600/50 text-red-400 hover:scale-105 hover:border-red-500'
            }`}
          >
            <ShieldAlert className="w-10 h-10 mb-1" />
            <span className="font-extrabold text-xs font-outfit uppercase tracking-wider">
              {panicActive ? 'Distress On' : 'Trigger Panic'}
            </span>
          </button>
        </div>

        <div className="text-[10px] text-gray-500">
          Seat Section 114 telemetry auto-attaches to signal.
        </div>
      </div>

      {/* Evacuation Guides & Info */}
      <div className="lg:col-span-2 space-y-5">
        
        {/* Flash Alert Banner */}
        {panicActive && (
          <div className="p-4 bg-red-600 text-white rounded-2xl flex items-center gap-3 animate-pulse">
            <Flame className="w-6 h-6 shrink-0" />
            <div className="text-xs">
              <span className="font-bold block uppercase tracking-wider">Emergency Egress Protocol Active</span>
              <p className="opacity-90">Please do not use elevator shafts. Walk calmly toward Exit Corridor 3 (North Plaza).</p>
            </div>
          </div>
        )}

        {/* Critical Evacuation Points */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Egress Safe Zones</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
              <span className="font-bold text-white block uppercase text-[10px]">Nearest Exit Corridor</span>
              <div className="flex items-center gap-1.5 text-red-400 font-bold">
                <MapPin className="w-4 h-4" /> Exit Corridor 3 (Behind Section 112)
              </div>
              <p className="text-[10.5px] text-gray-400">Clear path, ground level exit, wide double-doors.</p>
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1.5">
              <span className="font-bold text-white block uppercase text-[10px]">Primary Assembly Area</span>
              <div className="flex items-center gap-1.5 text-emerald-400 font-bold">
                <UserCheck className="w-4 h-4" /> Assembly Plaza Green A (North Plaza)
              </div>
              <p className="text-[10.5px] text-gray-400">Open grass area outside structural ring. EMS staging.</p>
            </div>
          </div>
        </div>

        {/* Direct Contacts Directory */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <Phone className="w-5 h-5 text-blue-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Emergency Hotlines</h3>
          </div>

          <div className="space-y-2.5">
            {emergencyContacts.map((contact, idx) => (
              <div 
                key={idx}
                className="p-3 bg-slate-900/40 border border-white/5 rounded-xl flex items-center justify-between text-xs font-medium"
              >
                <div>
                  <h5 className="font-bold text-white font-outfit">{contact.title}</h5>
                  <span className="text-[10px] text-gray-500 block mt-0.5">{contact.desc}</span>
                </div>
                <a
                  href={`tel:${contact.phone}`}
                  className="py-1 px-3 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-bold text-[10px] uppercase tracking-wider transition-all"
                >
                  Call Now
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
