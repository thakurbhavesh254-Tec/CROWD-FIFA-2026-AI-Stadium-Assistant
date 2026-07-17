import React, { useState } from 'react';
import { 
  Home, Bot, Navigation, Users, Bus, Leaf, Accessibility, 
  UserCheck, ShieldAlert, Info, Menu, X, Sun, Moon, Bell,
  Volume2, VolumeX, AlertTriangle, ChevronDown
} from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (enabled: boolean) => void;
  notificationsCount: number;
  setNotificationsOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  darkMode,
  setDarkMode,
  voiceEnabled,
  setVoiceEnabled,
  notificationsCount,
  setNotificationsOpen
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPagesDropdown, setShowPagesDropdown] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'assistant', label: 'AI Assistant', icon: Bot },
    { id: 'navigation', label: 'Stadium Nav', icon: Navigation },
    { id: 'crowd', label: 'Crowd Intelligence', icon: Users },
    { id: 'transport', label: 'Transport', icon: Bus },
  ];

  const secondaryItems = [
    { id: 'sustainability', label: 'Sustainability', icon: Leaf },
    { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
    { id: 'volunteer', label: 'Volunteer Hub', icon: UserCheck },
    { id: 'organizer', label: 'Organizer Panel', icon: Info }, // use info or layout
    { id: 'about', label: 'About App', icon: Info },
  ];

  const handlePageSelect = (pageId: string) => {
    setCurrentPage(pageId);
    setIsOpen(false);
    setShowPagesDropdown(false);
  };

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      darkMode ? 'glass border-b border-white/10' : 'glass-light border-b border-black/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handlePageSelect('home')}>
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-yellow-500 shadow-md">
              <span className="text-xl font-black text-white font-outfit">🏆</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-sm tracking-wider uppercase font-outfit bg-gradient-to-r from-blue-400 via-purple-400 to-yellow-400 bg-clip-text text-transparent">
                FIFA 2026
              </span>
              <span className="text-[10px] opacity-75 font-semibold -mt-1">AI Stadium Assistant</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handlePageSelect(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold tracking-wide transition-all ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                      : 'hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}

            {/* Dropdown for More Pages */}
            <div className="relative">
              <button
                onClick={() => setShowPagesDropdown(!showPagesDropdown)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold tracking-wide transition-all hover:bg-white/5 border ${
                  secondaryItems.some(item => item.id === currentPage)
                    ? 'bg-purple-600/20 text-purple-400 border-purple-500/30'
                    : 'border-transparent'
                }`}
              >
                More Features
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showPagesDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showPagesDropdown && (
                <div className={`absolute right-0 mt-2 w-52 rounded-2xl p-2 shadow-2xl z-50 border ${
                  darkMode ? 'glass border-white/10 text-white' : 'glass-light border-black/10 text-slate-800'
                }`}>
                  {secondaryItems.map(item => {
                    const Icon = item.icon;
                    const isActive = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handlePageSelect(item.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-left transition-all ${
                          isActive
                            ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                            : 'hover:bg-white/10 border border-transparent'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Emergency Command Button */}
            <button
              onClick={() => handlePageSelect('emergency')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wider uppercase border border-red-500/40 text-red-400 bg-red-500/10 hover:bg-red-500 hover:text-white transition-all`}
            >
              <AlertTriangle className="w-4 h-4 animate-pulse" />
              EMERGENCY
            </button>
          </div>

          {/* Settings & Config (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Audio Settings */}
            <button
              onClick={() => setVoiceEnabled(!voiceEnabled)}
              title={voiceEnabled ? "Mute speech output" : "Unmute speech output"}
              className={`p-2 rounded-xl transition-all bg-white/5 hover:bg-white/10 border border-white/5 ${
                voiceEnabled ? 'text-blue-400' : 'text-gray-400'
              }`}
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setNotificationsOpen(true)}
              className="p-2 rounded-xl transition-all bg-white/5 hover:bg-white/10 border border-white/5 relative text-gray-300 hover:text-white"
            >
              <Bell className="w-4 h-4" />
              {notificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-slate-950 animate-pulse" />
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl transition-all bg-white/5 hover:bg-white/10 border border-white/5 text-gray-300 hover:text-white"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Emergency Command Button */}
            <button
              onClick={() => handlePageSelect('emergency')}
              className={`p-1.5 rounded-lg border border-red-500/40 text-red-400 bg-red-500/10 hover:bg-red-500 hover:text-white transition-all`}
            >
              <AlertTriangle className="w-4.5 h-4.5 animate-pulse" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-lg bg-white/5 text-gray-300"
            >
              {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className={`lg:hidden border-t ${
          darkMode ? 'glass border-white/10 text-white' : 'glass-light border-black/10 text-slate-800'
        } py-3 px-4 flex flex-col gap-2 max-h-[85vh] overflow-y-auto`}>
          <div className="grid grid-cols-2 gap-2">
            {[...menuItems, ...secondaryItems].map(item => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handlePageSelect(item.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-blue-600/25 text-blue-400 border border-blue-500/30'
                      : 'bg-white/5 hover:bg-white/10 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="flex gap-2 mt-2 pt-2 border-t border-white/5">
            <button
              onClick={() => {
                setVoiceEnabled(!voiceEnabled);
              }}
              className="flex-1 flex items-center justify-center gap-2 p-2 rounded-xl bg-white/5 text-xs font-bold"
            >
              {voiceEnabled ? <Volume2 className="w-4 h-4 text-blue-400" /> : <VolumeX className="w-4 h-4" />}
              {voiceEnabled ? 'Voice Enabled' : 'Voice Off'}
            </button>

            <button
              onClick={() => {
                setNotificationsOpen(true);
                setIsOpen(false);
              }}
              className="flex-1 flex items-center justify-center gap-2 p-2 rounded-xl bg-white/5 text-xs font-bold"
            >
              <Bell className="w-4 h-4" />
              Inbox ({notificationsCount})
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
