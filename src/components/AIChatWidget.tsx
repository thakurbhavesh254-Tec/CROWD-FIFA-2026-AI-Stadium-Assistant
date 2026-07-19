import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, X, Send, Mic, Volume2, VolumeX, Globe, ChevronDown } from 'lucide-react';
import { Message } from '../types';
import { 
  SUPPORTED_LANGUAGES, 
  getLanguageInfo, 
  generateAIResponse 
} from '../services/aiService';
import { FormattedText } from './FormattedText';

interface AIChatWidgetProps {
  darkMode: boolean;
  selectedLang: string;
  setSelectedLang: (lang: string) => void;
}

export const AIChatWidget: React.FC<AIChatWidgetProps> = ({ darkMode, selectedLang, setSelectedLang }) => {
  const currentLangInfo = getLanguageInfo(selectedLang);

  const [isOpen, setIsOpen] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'w-init',
      sender: 'ai',
      text: currentLangInfo.welcome,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Update initial message welcome when language changes
  useEffect(() => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === 'w-init') {
        return { ...msg, text: currentLangInfo.welcome };
      }
      return msg;
    }));
  }, [selectedLang]);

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
      const history = messages.filter(m => m.id !== 'w-init');
      const responseText = await generateAIResponse(text, history, selectedLang);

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
        utterance.lang = currentLangInfo.bcp47;
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.error(e);
      setIsTyping(false);
    }
  };

  const startSpeechRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = currentLangInfo.bcp47;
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
        setInputText(currentLangInfo.suggestions[0].text);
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
            className={`w-[360px] max-w-[calc(100vw-2rem)] h-[490px] rounded-3xl overflow-hidden shadow-2xl border flex flex-col mb-4 transition-colors duration-300 ${
              darkMode 
                ? 'bg-slate-950/95 border-white/10 text-white shadow-[0_0_30px_rgba(0,0,0,0.8)]' 
                : 'bg-white/95 border-black/10 text-slate-900 shadow-[0_0_20px_rgba(0,0,0,0.15)]'
            } backdrop-blur-md`}
          >
            {/* Header */}
            <div className="p-3.5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-blue-600/20 to-purple-600/20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                  🤖
                </div>
                <div>
                  <h4 className="font-extrabold text-xs font-outfit uppercase tracking-wider block">FIFA AI Co-Pilot</h4>
                  <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                    LIVE ({currentLangInfo.flag} {currentLangInfo.code.toUpperCase()})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Language Selector Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setShowLangMenu(!showLangMenu)}
                    className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-[10px] font-bold flex items-center gap-1 transition-all text-gray-200"
                    title="Change Language"
                  >
                    <Globe className="w-3 h-3 text-blue-400" />
                    <span>{currentLangInfo.flag}</span>
                    <ChevronDown className="w-3 h-3 opacity-70" />
                  </button>

                  {showLangMenu && (
                    <div className={`absolute right-0 mt-2 w-40 rounded-xl p-1.5 shadow-2xl z-50 border grid grid-cols-1 gap-1 max-h-48 overflow-y-auto ${
                      darkMode ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-black/10 text-slate-900'
                    }`}>
                      {SUPPORTED_LANGUAGES.map(lang => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setSelectedLang(lang.code);
                            setShowLangMenu(false);
                          }}
                          className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold text-left transition-all ${
                            selectedLang === lang.code
                              ? 'bg-blue-600/30 text-blue-400'
                              : 'hover:bg-white/10'
                          }`}
                        >
                          <span>{lang.name}</span>
                          <span>{lang.flag}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setVoiceEnabled(!voiceEnabled)}
                  className={`p-1.5 rounded-lg border transition-all ${
                    voiceEnabled ? 'bg-purple-600/20 text-purple-400 border-purple-500/30' : 'bg-white/5 border-transparent text-gray-400'
                  }`}
                  title="Voice Reader"
                >
                  {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Messaging */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5">
              {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[88%] p-3 rounded-2xl text-[11.5px] leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : darkMode 
                        ? 'bg-slate-900 border border-white/5 text-gray-100 rounded-tl-none' 
                        : 'bg-slate-100 border border-black/5 text-slate-800 rounded-tl-none'
                  }`}>
                    <FormattedText text={msg.text} />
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
              {currentLangInfo.suggestions.slice(0, 5).map((p, idx) => (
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
                title={`Voice input (${currentLangInfo.name})`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder={`Ask (${currentLangInfo.name})...`}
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
