import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, X, Send, Mic, Volume2, VolumeX } from 'lucide-react';
import { Message } from '../types';

interface AIChatWidgetProps {
  darkMode: boolean;
}

const WIDGET_SUGGESTIONS = [
  { text: 'Where is my seat?', icon: '🎟️' },
  { text: 'Which gate is closest to Sec 114?', icon: '🚪' },
  { text: 'Find nearest family washrooms', icon: '🚻' },
  { text: 'Is Gate B congested right now?', icon: '👥' },
];

export const AIChatWidget: React.FC<AIChatWidgetProps> = ({ darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'w-init',
      sender: 'ai',
      text: 'Hi there! I am your FIFA 2026 Assistant. Ask me anything about seats, transport, concessions, or safety!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `w-u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

      const contents = messages.filter(m => m.id !== 'w-init').map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      }));
      contents.push({
        role: 'user',
        parts: [{ text: text }]
      });

      const systemInstruction = `You are the FIFA 2026 AI Stadium Assistant. You are helper for MetLife Stadium, East Rutherford.
Provide helpful, concise, and friendly guidance for fans.
Key stadium facts:
- Seat: Section 114, Row F, Seat 14. Access via Gate C. Take main escalator to Level 1, turn right, walk 40m past food court.
- Restrooms: Male, Female, and Accessible washrooms behind Sec 112. Family/baby change behind Sec 116.
- Concessions (Sec 115): NYC Halal (Gyro, 5m), Stadium Pizza (GF, 12m), El Capitan Tacos (8m). Water station next to Pizza.
- Gate B: HIGH DENSITY (25m wait). Recommend Gate C (3m wait) or D (5m wait).
- EV Charging: Lot P3 (North), Rows C & D.
- Transport: MetLife Express Subway Link (Line 6) runs every 3 mins from Central Terminal. Walk route is 7 mins.
- Emergency: Exit Corridor 3 behind Sec 112. Assembly Point is Plaza Green A (North).
Be friendly and concise (max 120 words). Match the user's language. Use markdown.`;

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: { temperature: 0.7, maxOutputTokens: 400 }
        })
      });

      let responseText = "Sorry, I encountered an issue. Please try again.";
      if (response.ok) {
        const data = await response.json();
        responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || responseText;
      } else {
        throw new Error("API fail");
      }

      const aiMsg: Message = {
        id: `w-a-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);

      if (voiceEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(responseText.replace(/[*#]/g, ''));
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.error(e);
      setTimeout(() => {
        const aiMsg: Message = {
          id: `w-a-err-${Date.now()}`,
          sender: 'ai',
          text: "I couldn't reach the live AI server, but here is what I can tell you: Seat Section 114 is accessible via Gate C. Gate B is currently busy (25 min wait). Walk to Gate C or D instead.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, aiMsg]);
        setIsTyping(false);
      }, 1000);
    }
  };

  const startSpeechRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onstart = () => setIsRecording(true);
      recognition.onresult = (event: any) => {
        const result = event.results[0][0].transcript;
        setInputText(result);
      };
      recognition.onerror = () => setIsRecording(false);
      recognition.onend = () => setIsRecording(false);
      recognition.start();
    } else {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setInputText("Is Gate B crowded?");
      }, 1500);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className={`w-[360px] max-w-[calc(100vw-2rem)] h-[480px] rounded-3xl overflow-hidden shadow-2xl border flex flex-col mb-4 transition-colors duration-300 ${
              darkMode 
                ? 'bg-slate-950/95 border-white/10 text-white shadow-[0_0_30px_rgba(0,0,0,0.8)]' 
                : 'bg-white/95 border-black/10 text-slate-900 shadow-[0_0_20px_rgba(0,0,0,0.15)]'
            } backdrop-blur-md`}
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-blue-600/20 to-purple-600/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                  🤖
                </div>
                <div>
                  <h4 className="font-extrabold text-xs font-outfit uppercase tracking-wider block">FIFA AI Co-Pilot</h4>
                  <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                    LIVE ASSISTANT
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setVoiceEnabled(!voiceEnabled)}
                  className={`p-1.5 rounded-lg border transition-all ${
                    voiceEnabled ? 'bg-purple-600/20 text-purple-400 border-purple-500/30' : 'bg-white/5 border-transparent text-gray-400'
                  }`}
                  title="Voice Reader"
                >
                  {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messaging */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-[11.5px] leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : darkMode 
                        ? 'bg-slate-900 border border-white/5 text-gray-100 rounded-tl-none' 
                        : 'bg-slate-100 border border-black/5 text-slate-800 rounded-tl-none'
                  }`}>
                    <div className="whitespace-pre-line font-medium">{msg.text}</div>
                    <div className="text-[7.5px] mt-1 opacity-55 text-right">{msg.timestamp}</div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-2xl rounded-tl-none flex items-center gap-1 bg-slate-900/50 border border-white/5">
                    <span className="w-1.2 h-1.2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.2 h-1.2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.2 h-1.2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions */}
            <div className="p-2 bg-white/5 border-t border-white/5 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
              {WIDGET_SUGGESTIONS.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.text)}
                  className="px-2.5 py-1.5 rounded-xl bg-white/5 hover:bg-blue-600 hover:text-white border border-white/5 text-[9px] font-bold flex items-center gap-1 transition-all text-gray-300 shrink-0"
                >
                  <span>{p.icon}</span>
                  <span>{p.text}</span>
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-white/10 flex items-center gap-1.5">
              <button
                onClick={startSpeechRecording}
                className={`p-2 rounded-xl transition-all ${
                  isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-white/5 hover:bg-white/10 text-gray-400'
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder="Ask assistant..."
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSendMessage(inputText)}
                className={`flex-1 p-2 rounded-xl text-xs border focus:outline-none transition-all ${
                  darkMode ? 'bg-slate-950 border-white/10 text-white focus:border-blue-500' : 'bg-white border-black/10 focus:border-blue-500'
                }`}
              />
              <button
                onClick={() => handleSendMessage(inputText)}
                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main floating action toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-all hover:scale-110 flex items-center justify-center border border-white/20 relative"
        title="Chat with AI Stadium Assistant"
      >
        {isOpen ? <X className="w-5.5 h-5.5" /> : <Bot className="w-5.5 h-5.5 animate-bounce" style={{ animationDuration: '3s' }} />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        )}
      </button>
    </div>
  );
};
