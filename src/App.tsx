import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { AIAssistant } from './pages/AIAssistant';
import { Navigation } from './pages/Navigation';
import { CrowdIntelligence } from './pages/CrowdIntelligence';
import { TransportPlanner } from './pages/TransportPlanner';
import { Sustainability } from './pages/Sustainability';
import { Accessibility } from './pages/Accessibility';
import { VolunteerDashboard } from './pages/VolunteerDashboard';
import { OrganizerDashboard } from './pages/OrganizerDashboard';
import { EmergencyHelp } from './pages/EmergencyHelp';
import { About } from './pages/About';
import { QRCodeScanner } from './components/QRCodeScanner';
import { AIChatWidget } from './components/AIChatWidget';
import { Bell, X, Ticket } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [selectedLang, setSelectedLang] = useState<string>('en');
  const [largeText, setLargeText] = useState<boolean>(false);
  const [colorBlindMode, setColorBlindMode] = useState<string>('none');
  
  const [bookmarks, setBookmarks] = useState<string[]>(['loc-seat']);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Section 114 Row F',
    'Gate C wait time',
    'El Capitan Tacos'
  ]);
  const [favoriteStadium, setFavoriteStadium] = useState<string>('MetLife Stadium, East Rutherford');

  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [ticketModalOpen, setTicketModalOpen] = useState<boolean>(false);
  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: '🚨 Egress Warning: Gate B Congested',
      desc: 'Gate B density has reached Critical (28m wait). Use Gate C or D for faster egress.',
      time: '10 min ago',
      read: false
    },
    {
      id: 'n-2',
      title: '🌱 Eco Points Awarded!',
      desc: 'You registered a water refill! 50 points added to your ticket wallet.',
      time: '1 hr ago',
      read: false
    },
    {
      id: 'n-3',
      title: '⚽ Matchday Kickoff!',
      desc: 'Welcome to MetLife Stadium. USA vs ENG kicks off in 30 minutes.',
      time: '2 hr ago',
      read: true
    }
  ]);

  const notificationsCount = notifications.filter(n => !n.read).length;

  const toggleBookmark = (item: string) => {
    setBookmarks(prev => 
      prev.includes(item) ? prev.filter(b => b !== item) : [...prev, item]
    );
  };

  const addRecentSearch = (query: string) => {
    if (!query.trim()) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s !== query);
      return [query, ...filtered].slice(0, 5);
    });
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Apply dark mode to HTML tag or top level element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Color Blind Simulation Classes applied as filters in index.css
  const getColorBlindClass = () => {
    switch (colorBlindMode) {
      case 'deuteranopia':
        return 'deuteranopia-filter';
      case 'protanopia':
        return 'protanopia-filter';
      case 'tritanopia':
        return 'tritanopia-filter';
      default:
        return '';
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      darkMode ? 'bg-fifa-gradient text-white' : 'bg-fifa-gradient-light text-slate-900'
    } ${getColorBlindClass()} ${largeText ? 'large-text' : ''}`}>
      
      {/* Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
        notificationsCount={notificationsCount}
        setNotificationsOpen={setNotificationsOpen}
      />

      {/* Floating Ticket / Gate Scanner Button */}
      <button
        onClick={() => setTicketModalOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all hover:scale-110 flex items-center justify-center border border-white/20"
        title="View Match Ticket / Gate Scanner"
      >
        <Ticket className="w-5.5 h-5.5 animate-pulse" />
      </button>

      {/* Floating AI Chatbot Widget */}
      <AIChatWidget darkMode={darkMode} selectedLang={selectedLang} setSelectedLang={setSelectedLang} />

      {/* Main Content Area */}
      <main className="flex-grow pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {currentPage === 'home' && (
          <Home
            darkMode={darkMode}
            setCurrentPage={setCurrentPage}
            favoriteStadium={favoriteStadium}
            setFavoriteStadium={setFavoriteStadium}
          />
        )}
        {currentPage === 'assistant' && (
          <AIAssistant
            darkMode={darkMode}
            voiceEnabled={voiceEnabled}
            setVoiceEnabled={setVoiceEnabled}
            selectedLang={selectedLang}
            setSelectedLang={setSelectedLang}
            recentSearches={recentSearches}
            addRecentSearch={addRecentSearch}
          />
        )}
        {currentPage === 'navigation' && (
          <Navigation
            darkMode={darkMode}
            bookmarks={bookmarks}
            toggleBookmark={toggleBookmark}
            recentSearches={recentSearches}
            addRecentSearch={addRecentSearch}
          />
        )}
        {currentPage === 'crowd' && <CrowdIntelligence darkMode={darkMode} />}
        {currentPage === 'transport' && <TransportPlanner darkMode={darkMode} />}
        {currentPage === 'sustainability' && <Sustainability darkMode={darkMode} />}
        {currentPage === 'accessibility' && (
          <Accessibility
            darkMode={darkMode}
            largeText={largeText}
            setLargeText={setLargeText}
            colorBlindMode={colorBlindMode}
            setColorBlindMode={setColorBlindMode}
            voiceEnabled={voiceEnabled}
            setVoiceEnabled={setVoiceEnabled}
          />
        )}
        {currentPage === 'volunteer' && <VolunteerDashboard darkMode={darkMode} />}
        {currentPage === 'organizer' && <OrganizerDashboard darkMode={darkMode} />}
        {currentPage === 'emergency' && (
          <EmergencyHelp darkMode={darkMode} voiceEnabled={voiceEnabled} />
        )}
        {currentPage === 'about' && <About darkMode={darkMode} />}
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} setCurrentPage={setCurrentPage} />

      {/* Notifications Drawer Modal */}
      {notificationsOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setNotificationsOpen(false)} />
          
          <div className={`relative w-full max-w-md h-full flex flex-col shadow-2xl border-l transition-colors duration-300 ${
            darkMode ? 'bg-slate-950 border-white/10 text-white' : 'bg-white border-black/10 text-slate-900'
          } animate-slide-in`}>
            {/* Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-400" />
                <h3 className="font-extrabold text-sm uppercase tracking-wider font-outfit">Notification Center</h3>
              </div>
              <button 
                onClick={() => setNotificationsOpen(false)} 
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {notifications.map(notif => (
                <div 
                  key={notif.id}
                  className={`p-3.5 rounded-xl border transition-all ${
                    notif.read 
                      ? 'bg-white/5 border-white/5 text-gray-400' 
                      : 'bg-blue-600/10 border-blue-500/30 text-white shadow-md'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-extrabold text-xs">{notif.title}</span>
                    <span className="text-[9px] text-gray-500 font-semibold">{notif.time}</span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-85">{notif.desc}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-white/5 flex gap-2">
              <button
                onClick={markAllNotificationsRead}
                className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md"
              >
                Mark all as read
              </button>
              <button
                onClick={() => setNotificationsOpen(false)}
                className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all border border-white/10 text-gray-400 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ticket / Scanner Modal */}
      {ticketModalOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md animate-fade-in" onClick={() => setTicketModalOpen(false)} />
          
          <div className={`relative w-full max-w-lg rounded-3xl shadow-2xl border ${
            darkMode ? 'bg-slate-950/95 border-white/10' : 'bg-white/95 border-black/10'
          } p-6 animate-scale-up overflow-y-auto max-h-[90vh]`}>
            {/* Header */}
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
              <h3 className={`font-extrabold text-sm uppercase tracking-wider font-outfit ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>My Ticket & Scanner</h3>
              <button 
                onClick={() => setTicketModalOpen(false)} 
                className="p-1 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* QRCodeScanner Component */}
            <QRCodeScanner darkMode={darkMode} />
          </div>
        </div>
      )}
    </div>
  );
}
