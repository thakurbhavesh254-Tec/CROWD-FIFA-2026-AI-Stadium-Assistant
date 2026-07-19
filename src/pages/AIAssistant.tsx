import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Volume2, VolumeX, Globe, Sparkles } from 'lucide-react';
import { Message } from '../types';
import { 
  SUPPORTED_LANGUAGES, 
  getLanguageInfo, 
  generateAIResponse, 
  translateStadiumAnnouncement 
} from '../services/aiService';
import { FormattedText } from '../components/FormattedText';

interface AIAssistantProps {
  darkMode: boolean;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
  selectedLang: string;
  setSelectedLang: (lang: string) => void;
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({
  darkMode,
  voiceEnabled,
  setVoiceEnabled,
  selectedLang,
  setSelectedLang,
  recentSearches,
  addRecentSearch
}) => {
  const currentLangInfo = getLanguageInfo(selectedLang);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm-init',
      sender: 'ai',
      text: currentLangInfo.welcome,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      language: selectedLang
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [translationText, setTranslationText] = useState('');
  const [translatedResult, setTranslatedResult] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Update initial message welcome when selected language changes
  useEffect(() => {
    setMessages(prev => prev.map(msg => {
      if (msg.id === 'm-init') {
        return { ...msg, text: currentLangInfo.welcome, language: selectedLang };
      }
      return msg;
    }));
  }, [selectedLang]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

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
      const chatHistory = messages.filter(m => m.id !== 'm-init');
      const responseText = await generateAIResponse(text, chatHistory, selectedLang);

      const responseMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        language: selectedLang
      };

      setMessages(prev => [...prev, responseMsg]);
      setIsTyping(false);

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
      utterance.lang = currentLangInfo.bcp47;
      window.speechSynthesis.speak(utterance);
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
      }, 1800);
    }
  };

  const translateAnnouncement = () => {
    if (!translationText.trim()) return;
    setTranslatedResult("Translating standard stadium audio feed...");
    setTimeout(() => {
      setTranslatedResult(translateStadiumAnnouncement(translationText, selectedLang));
    }, 600);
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
                {SUPPORTED_LANGUAGES.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLang(lang.code)}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-all border ${
                      selectedLang === lang.code
                        ? 'bg-blue-600/25 text-blue-400 border-blue-500/50 shadow-md'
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
                <span className="text-[10px] text-gray-500 block">AI reads answers aloud ({currentLangInfo.name})</span>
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
            Translate gate loudspeaker announcements or ticketing guidelines into {currentLangInfo.name}.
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
              Translate ({currentLangInfo.flag} {currentLangInfo.name})
            </button>
            {translatedResult && (
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-[11px] leading-relaxed text-yellow-300 animate-fade-in font-medium">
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
                ONLINE (VIRTUAL ASSISTANT - {currentLangInfo.flag} {currentLangInfo.name})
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
                <FormattedText text={msg.text} />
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
          {currentLangInfo.suggestions.map((p, idx) => (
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
            title={`Voice input (${currentLangInfo.name})`}
          >
            <Mic className="w-5 h-5" />
          </button>

          <input
            type="text"
            placeholder={`Ask in ${currentLangInfo.name}...`}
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
