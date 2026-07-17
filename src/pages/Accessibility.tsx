import React, { useState } from 'react';
import { 
  Accessibility as AccessIcon, ShieldAlert, Sparkles, Navigation, 
  HelpCircle, Eye, Info, Volume2, CheckCircle2 
} from 'lucide-react';

interface AccessibilityProps {
  darkMode: boolean;
  largeText: boolean;
  setLargeText: (large: boolean) => void;
  colorBlindMode: string;
  setColorBlindMode: (mode: string) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
}

export const Accessibility: React.FC<AccessibilityProps> = ({
  darkMode,
  largeText,
  setLargeText,
  colorBlindMode,
  setColorBlindMode,
  voiceEnabled,
  setVoiceEnabled
}) => {
  const [activeTab, setActiveTab] = useState<'aids' | 'routes'>('aids');
  const [audioPromptInput, setAudioPromptInput] = useState('');
  const [audioPromptResult, setAudioPromptResult] = useState('');

  const triggerAudioDescription = () => {
    if (!audioPromptInput.trim()) return;
    setAudioPromptResult("Analyzing camera view or coordinates...");
    setTimeout(() => {
      const description = `[AI Voice Output]: "Section 114 Row F is located straight ahead through corridor 12. There is a wheelchair ramp on your left, with an elevator bank behind the concession stand."`;
      setAudioPromptResult(description);
      if (voiceEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(description.replace(/\[.*\]:/, ''));
        window.speechSynthesis.speak(utterance);
      }
    }, 1200);
  };

  const elevatorList = [
    { name: 'Elevator Bank A (North Gate)', status: 'Operating', level: 'All Levels' },
    { name: 'Elevator Bank B (South Corridor)', status: 'Operating', level: 'Levels 1 & 2' },
    { name: 'Elevator Bank C (VIP West Plaza)', status: 'Maintenance', level: 'Levels 1 - 3' }
  ];

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8 ${largeText ? 'text-lg' : ''}`}>
      {/* Settings Panel */}
      <div className="lg:col-span-1 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-blue-500/20`}>
          <div className="flex items-center gap-2 mb-4">
            <AccessIcon className="w-5 h-5 text-blue-400" />
            <h3 className={`font-extrabold font-outfit uppercase tracking-wider ${largeText ? 'text-sm' : 'text-xs'}`}>Inclusive Settings</h3>
          </div>

          <div className="space-y-4">
            {/* Text size selector */}
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Display Text Size</span>
              <div className="flex bg-white/5 p-1 rounded-xl">
                <button
                  onClick={() => setLargeText(false)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    !largeText ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Standard
                </button>
                <button
                  onClick={() => setLargeText(true)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    largeText ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  Large Text
                </button>
              </div>
            </div>

            {/* Color blind themes selector */}
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Color Blind Simulation</span>
              <select
                value={colorBlindMode}
                onChange={(e) => setColorBlindMode(e.target.value)}
                className={`w-full p-2.5 rounded-xl text-xs font-bold border transition-all ${
                  darkMode ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-black/10 text-slate-800'
                } focus:outline-none`}
              >
                <option value="none">Standard Palette (None)</option>
                <option value="deuteranopia">Deuteranopia (Red-Green)</option>
                <option value="protanopia">Protanopia (Red-Weakness)</option>
                <option value="tritanopia">Tritanopia (Blue-Yellow)</option>
              </select>
            </div>

            {/* Speech assist */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div>
                <span className="text-xs font-bold block">Audio Egress Assist</span>
                <span className="text-[10px] text-gray-500 block">Read routes aloud</span>
              </div>
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`p-2 rounded-xl border transition-all ${
                  voiceEnabled 
                    ? 'bg-purple-600/25 text-purple-400 border-purple-500/30 shadow-sm' 
                    : 'bg-white/5 border-transparent text-gray-400'
                }`}
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Audio Navigation Generator (AI Assistance for Visually Impaired) */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-xs font-outfit uppercase tracking-wider">AI Screen Reader Description</h3>
          </div>
          <p className="text-[10.5px] text-gray-400 mb-3 leading-relaxed">
            Enter your location or section coordinate to get a synthesized layout description.
          </p>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="e.g., Row F Section 114"
              value={audioPromptInput}
              onChange={(e) => setAudioPromptInput(e.target.value)}
              className={`w-full p-2.5 rounded-xl text-xs border focus:outline-none transition-all ${
                darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-blue-500' : 'bg-white border-black/10 focus:border-blue-500'
              }`}
            />
            <button
              onClick={triggerAudioDescription}
              className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl shadow-md"
            >
              Generate Audio Guide
            </button>
            {audioPromptResult && (
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] leading-relaxed text-yellow-400 animate-fade-in font-medium">
                {audioPromptResult}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main inclusive details */}
      <div className="lg:col-span-2 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AccessIcon className="w-5 h-5 text-blue-400" />
              <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Accessibility Resources</h3>
            </div>
            
            <div className="flex bg-white/5 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('aids')}
                className={`py-1 px-3 rounded-lg text-[10px] font-bold uppercase transition-all ${
                  activeTab === 'aids' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Services
              </button>
              <button
                onClick={() => setActiveTab('routes')}
                className={`py-1 px-3 rounded-lg text-[10px] font-bold uppercase transition-all ${
                  activeTab === 'routes' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                Elevators
              </button>
            </div>
          </div>

          {activeTab === 'aids' ? (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 bg-slate-900/40 border border-white/5 rounded-xl space-y-1">
                  <span className="font-bold text-xs text-white">Wheelchair Pick-up Points</span>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Available at Gate A, C, and outer Parking Lots. Request via volunteer live chat or flag staff wearing yellow accessibility badges.
                  </p>
                </div>
                <div className="p-3.5 bg-slate-900/40 border border-white/5 rounded-xl space-y-1">
                  <span className="font-bold text-xs text-white">Sign Language Support (ASL/LSM)</span>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Major matchday screens feature inline sign language feeds. Volunteers trained in basic sign language are stationed at Info Pods.
                  </p>
                </div>
                <div className="p-3.5 bg-slate-900/40 border border-white/5 rounded-xl space-y-1">
                  <span className="font-bold text-xs text-white">Accessible Parking (Lot P5)</span>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Reserve accessible parking slots in advance. Low-floor accessible shuttle busses run continuous loops to Gates A and C.
                  </p>
                </div>
                <div className="p-3.5 bg-slate-900/40 border border-white/5 rounded-xl space-y-1">
                  <span className="font-bold text-xs text-white">Sensory Quiet Rooms</span>
                  <p className="text-[11px] text-gray-400 leading-relaxed">
                    Quiet sensory integration rooms behind Section 117 are open for families needing respite from large stadium noise.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {elevatorList.map((elv, idx) => (
                <div key={idx} className="p-3 bg-slate-900/40 border border-white/5 rounded-xl flex justify-between items-center text-xs">
                  <div>
                    <h5 className="font-bold text-white font-outfit">{elv.name}</h5>
                    <span className="text-[10px] text-gray-500 block uppercase font-bold mt-0.5">Destinations: {elv.level}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase border ${
                    elv.status === 'Operating' 
                      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' 
                      : 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
                  }`}>
                    {elv.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
