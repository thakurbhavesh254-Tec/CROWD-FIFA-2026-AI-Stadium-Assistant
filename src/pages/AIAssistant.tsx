import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Mic, Volume2, VolumeX, Globe, AlertTriangle, Sparkles, Check, CheckSquare } from 'lucide-react';
import { Message } from '../types';

interface AIAssistantProps {
  darkMode: boolean;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
}

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹' },
  { code: 'de', name: 'German', flag: '🇩🇪' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵' }
];

const SUGGESTED_PROMPTS = [
  { text: 'Where is my seat?', icon: '🎟️' },
  { text: 'Which gate is closest to Section 114?', icon: '🚪' },
  { text: 'Find nearest family washrooms', icon: '🚻' },
  { text: 'What food stands are behind Sec 115?', icon: '🌭' },
  { text: 'How crowded is Gate B queue?', icon: '👥' },
  { text: 'Which parking has EV charging?', icon: '⚡' },
  { text: 'What is the fastest transit home?', icon: '🚇' },
  { text: 'Translate announcement audio', icon: '🗣️' },
  { text: 'What do I do in an emergency?', icon: '🚨' }
];

const MOCK_ANSWERS: Record<string, string> = {
  'where is my seat?': "🎫 **Section 114, Row F, Seat 14**:\nEnter the stadium via **Gate C** (shortest lines). Take the main escalator to Level 1, turn right, and walk 40m past the Food Court. Follow the signage for Aisle 114. Wheelchair-accessible seating is in Row A.",
  'which gate is closest to section 114?': "🚪 **Closest Entry**: **Gate C** is your optimal entry gate, located just 120m from Sec 114. Currently, Gate C wait time is **3 minutes** (Low Density). Avoid Gate B (~22 min wait).",
  'find nearest family washrooms': "🚻 **Nearest Restrooms**: Located behind **Section 112** (Male, Female, Accessible) and behind **Section 116** (Gender-neutral and Family room with baby changing facilities). Both are within a 1-minute walk.",
  'what food stands are behind sec 115?': "🌭 **Stands behind Sec 115**:\n1. **NYC Halal Cart** (Gyro & Falafel - 5 min line)\n2. **Stadium Pizza Co** (Gluten-free available - 12 min line)\n3. **El Capitan Tacos** (Tacos & Margaritas - 8 min line)\nRefill your reusable water bottle at the station next to Stadium Pizza.",
  'how crowded is gate b queue?': "👥 **Gate B Crowd Status**: **HIGH DENSITY**. The waiting queue has approximately 240 fans with a wait time of **25 minutes**. \n💡 *AI Recommendation*: Walk 150m south to **Gate C** (3 min wait) or **Gate D** (5 min wait) to enter.",
  'which parking has ev charging?': "⚡ **EV Parking**: Available in **Parking Lot P3 (North)**. Rows C & D have 18 dual-head Type-2 chargers. Spaces can be bookmarked in the Transport Planner. Charging fee is included in stadium match day passes.",
  'what is the fastest transit home?': "🚇 **Fastest Transit**: The **MetLife Express Subway Link (Line 6)**. Trains run every 3 minutes from the Stadium central terminal. Walking route to the subway platform takes 7 minutes. It reduces carbon footprint by 84% compared to hailing a taxi.",
  'translate announcement audio': "🗣️ **Real-time Translation (PA Announcement)**:\n*\"Please note that Shuttle Bus 4 is now redirected to the North Subway Terminal. Accessibility guests should queue at Aisle 10B for boarding prioritization.\"*",
  'what do i do in an emergency?': "🚨 **Emergency Protocol**:\n1. Stay calm and listen to the overhead public address speaker.\n2. Locate the illuminated emergency signs. Your nearest safe exit path is **Exit Corridor 3** behind Sec 112.\n3. Assembly Point is **Plaza Green A (North)**. Do NOT use elevators. Tap the Emergency page for direct routes.",
  'default': "🤖 Thank you for asking. Based on live stadium telemetry, I recommend checking the Stadium Map (Nav) or the Crowd intelligence panels. Let me know if I can translate any details, find items, or assist with accessibility needs!"
};

// Helper function to call Google's Gemini API
const fetchGeminiResponse = async (userMessage: string, history: Message[], selectedLang: string): Promise<string> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  // Map messages to Gemini format (roles: user, model)
  const contents = history.map(msg => ({
    role: msg.sender === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }]
  }));

  // Add the current user query
  contents.push({
    role: 'user',
    parts: [{ text: userMessage }]
  });

  const systemInstruction = `You are the FIFA 2026 AI Stadium Assistant. You are helper for MetLife Stadium, East Rutherford.
Provide helpful, concise, and friendly guidance for fans.
Key stadium facts you should know:
- Your seat: Section 114, Row F, Seat 14. Access via Gate C. Take main escalator to Level 1, turn right, walk 40m past the food court.
- Restrooms: Male, Female, and Accessible washrooms behind Section 112. Gender-neutral and Family room with baby changing behind Section 116.
- Food stands behind Section 115:
  1. NYC Halal Cart (Gyro & Falafel - 5 min line)
  2. Stadium Pizza Co (Gluten-free available - 12 min line)
  3. El Capitan Tacos (Tacos & Margaritas - 8 min line)
  Refill station for reusable water bottles next to Stadium Pizza.
- Gate B crowd: Currently HIGH DENSITY (wait time 25 mins). Advise Gate C (3 min wait) or Gate D (5 min wait).
- EV Charging: Lot P3 (North), Rows C & D have 18 dual-head Type-2 chargers.
- Transport: MetLife Express Subway Link (Line 6) runs every 3 mins from Central Terminal. Walk route is 7 mins.
- Emergency: Stay calm, look for signs. Nearest safe exit path is Exit Corridor 3 behind Sec 112. Assembly Point is Plaza Green A (North).
Please reply in the user's language (e.g. if they write in Spanish, reply in Spanish; if in English, reply in English). Maintain a supportive, enthusiastic stadium assistant persona. Use markdown formatting. Keep your response under 150 words.`;

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    },
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 500
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Sorry, I couldn't process that response.";
  } catch (error) {
    console.error("Gemini API call failed, falling back to mock answers:", error);
    const lower = userMessage.toLowerCase().trim();
    for (const key of Object.keys(MOCK_ANSWERS)) {
      if (lower.includes(key) || key.includes(lower)) {
        return MOCK_ANSWERS[key];
      }
    }
    return MOCK_ANSWERS['default'];
  }
};

export const AIAssistant: React.FC<AIAssistantProps> = ({
  darkMode,
  voiceEnabled,
  setVoiceEnabled,
  recentSearches,
  addRecentSearch
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm-init',
      sender: 'ai',
      text: 'Hello! I am your FIFA 2026 AI Assistant. Select a language or ask me any question about seating, gates, food, transport, or accessibility.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: 'en'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [selectedLang, setSelectedLang] = useState('en');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [translationText, setTranslationText] = useState('');
  const [translatedResult, setTranslatedResult] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: selectedLang
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    addRecentSearch(text);

    try {
      // Exclude the initial welcome message from the API history context to keep it clean
      const chatHistory = messages.filter(m => m.id !== 'm-init');
      const responseText = await fetchGeminiResponse(text, chatHistory, selectedLang);

      const responseMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: selectedLang
      };

      setMessages(prev => [...prev, responseMsg]);
      setIsTyping(false);

      // Speak if enabled
      if (voiceEnabled) {
        speakResponse(responseText.replace(/[*#]/g, ''));
      }
    } catch (error) {
      console.error("Failed to generate response:", error);
      setIsTyping(false);
    }
  };

  const speakResponse = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = selectedLang;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startSpeechRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = selectedLang;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event: any) => {
        const result = event.results[0][0].transcript;
        setInputText(result);
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    } else {
      // Mock Speech recognition
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setInputText("Where is my seat?");
      }, 2000);
    }
  };

  // Instant Translator
  const translateAnnouncement = () => {
    if (!translationText.trim()) return;
    setTranslatedResult("Translating standard stadium audio feed...");
    setTimeout(() => {
      setTranslatedResult(
        `[Translated to ${LANGUAGES.find(l => l.code === selectedLang)?.name || 'English'}]: ` +
        `"Attencion fans, Gate B is experiencing brief queue hold-ups. We advice Section 112-118 ticket holders to proceed towards Gate C for entry."`
      );
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      {/* Settings & Language Panel */}
      <div className="lg:col-span-1 space-y-6">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-blue-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Assistant Settings</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase font-bold text-gray-400 block mb-1.5">Language</label>
              <div className="grid grid-cols-2 gap-2">
                {LANGUAGES.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLang(lang.code)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-all border ${
                      selectedLang === lang.code
                        ? 'bg-blue-600/20 text-blue-400 border-blue-500/40 shadow-sm'
                        : 'bg-white/5 hover:bg-white/10 border-transparent text-gray-300'
                    }`}
                  >
                    <span>{lang.name}</span>
                    <span className="text-sm">{lang.flag}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div>
                <span className="text-xs font-bold block">Audio Speech Assist</span>
                <span className="text-[10px] text-gray-500 block">AI reads answers aloud</span>
              </div>
              <button
                onClick={() => setVoiceEnabled(!voiceEnabled)}
                className={`p-2 rounded-xl transition-all border ${
                  voiceEnabled 
                    ? 'bg-purple-600/20 text-purple-400 border-purple-500/30' 
                    : 'bg-white/5 border-transparent text-gray-400'
                }`}
              >
                {voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Translation Card */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Announcement Translator</h3>
          </div>
          <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
            Translate gate loudspeaker announcements, pamphlets, or ticketing guidelines into your selected language.
          </p>
          <div className="space-y-3">
            <textarea
              placeholder="Paste announcement text here..."
              value={translationText}
              onChange={(e) => setTranslationText(e.target.value)}
              rows={2}
              className={`w-full p-3 rounded-xl text-xs border transition-all resize-none focus:outline-none ${
                darkMode ? 'bg-slate-900/60 border-white/10 text-white focus:border-purple-500' : 'bg-white border-black/10 focus:border-purple-500'
              }`}
            />
            <button
              onClick={translateAnnouncement}
              className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl shadow-md"
            >
              Translate
            </button>
            {translatedResult && (
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] leading-relaxed text-yellow-400 animate-fade-in font-medium">
                {translatedResult}
              </div>
            )}
          </div>
        </div>

        {/* Recent Search Prompts */}
        {recentSearches.length > 0 && (
          <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
            <span className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Recent Queries</span>
            <div className="flex flex-wrap gap-1.5">
              {recentSearches.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(s)}
                  className="px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded-lg text-[10px] font-semibold text-gray-300 max-w-[140px] truncate"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Chat Terminal */}
      <div className="lg:col-span-2 flex flex-col h-[70vh] rounded-3xl overflow-hidden relative border border-white/5 shadow-2xl">
        {/* Chat Header */}
        <div className={`p-4 ${darkMode ? 'bg-slate-900/90 border-b border-white/10' : 'bg-white border-b border-black/10'} flex items-center justify-between`}>
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-blue-600 text-white font-bold text-sm">
              🤖
            </div>
            <div>
              <span className="font-extrabold text-xs font-outfit uppercase tracking-wider block">GenAI Support Hub</span>
              <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                ONLINE (VIRTUAL ASSISTANT)
              </span>
            </div>
          </div>
        </div>

        {/* Messaging Area */}
        <div className={`flex-1 p-4 overflow-y-auto space-y-4 ${darkMode ? 'bg-slate-950/60' : 'bg-slate-50/50'}`}>
          {messages.map(msg => (
            <div 
              key={msg.id} 
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
            >
              <div className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : darkMode 
                    ? 'bg-slate-900 border border-white/5 text-gray-100 rounded-tl-none' 
                    : 'bg-white border border-black/5 text-slate-800 rounded-tl-none'
              }`}>
                {/* Markdown parsing replacement */}
                <div className="whitespace-pre-line font-medium">
                  {msg.text}
                </div>
                <div className={`text-[8px] mt-1.5 opacity-60 text-right`}>
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className={`p-3.5 rounded-2xl rounded-tl-none flex items-center gap-1.5 bg-slate-900/60 border border-white/5`}>
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Suggestion List */}
        <div className="p-2.5 bg-white/5 border-t border-white/5 flex gap-2 overflow-x-auto whitespace-nowrap">
          {SUGGESTED_PROMPTS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(p.text)}
              className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-blue-600 hover:text-white border border-white/5 text-[10px] font-bold flex items-center gap-1.5 transition-all text-gray-300 shrink-0"
            >
              <span>{p.icon}</span>
              <span>{p.text}</span>
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className={`p-3.5 ${darkMode ? 'bg-slate-900/90 border-t border-white/10' : 'bg-white border-t border-black/10'} flex items-center gap-2`}>
          <button
            onClick={startSpeechRecording}
            className={`p-2 rounded-xl transition-all ${
              isRecording 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
            }`}
            title="Voice input"
          >
            <Mic className="w-5 h-5" />
          </button>

          <input
            type="text"
            placeholder="Type your question..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            className={`flex-1 p-2.5 rounded-xl text-xs border focus:outline-none transition-all ${
              darkMode ? 'bg-slate-950 border-white/10 text-white focus:border-blue-500' : 'bg-white border-black/10 focus:border-blue-500'
            }`}
          />

          <button
            onClick={() => handleSendMessage(inputText)}
            className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md"
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
