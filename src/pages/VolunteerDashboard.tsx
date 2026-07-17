import React, { useState } from 'react';
import { 
  UserCheck, ClipboardList, AlertCircle, HelpCircle, 
  MessageSquare, RefreshCw, Send, ShieldAlert, BadgeCheck 
} from 'lucide-react';
import { VolunteerTask, IncidentReport } from '../types';

interface VolunteerProps {
  darkMode: boolean;
}

const INITIAL_TASKS: VolunteerTask[] = [
  { id: 't-1', title: 'Guide Section 114 queue flow', time: '17:30 - 19:30', status: 'In Progress', location: 'Gate C escalator corridor' },
  { id: 't-2', title: 'Deliver water to Info Desk 3', time: '19:45 - 20:15', status: 'Pending', location: 'Info Plaza East' },
  { id: 't-3', title: 'Assist wheelchair guest boarding', time: '21:00 - 21:30', status: 'Pending', location: 'Metro Shuttle Loop' }
];

const INITIAL_INCIDENTS: IncidentReport[] = [
  { id: 'inc-1', title: 'Spilled liquid - slipping hazard', time: '17:15', status: 'Open', priority: 'Medium', location: 'Aisle 114 concourse', reportedBy: 'Vol. Sarah Connor' },
  { id: 'inc-2', title: 'Broken ticket scan barrier 3', time: '16:40', status: 'Resolved', priority: 'High', location: 'Gate B Entryway', reportedBy: 'Vol. John Doe' }
];

export const VolunteerDashboard: React.FC<VolunteerProps> = ({ darkMode }) => {
  const [tasks, setTasks] = useState<VolunteerTask[]>(INITIAL_TASKS);
  const [incidents, setIncidents] = useState<IncidentReport[]>(INITIAL_INCIDENTS);
  const [lostItems, setLostItems] = useState([
    { id: 'lf-1', item: 'Black leather wallet', place: 'Section 114 Row G', status: 'Claimed' },
    { id: 'lf-2', item: 'iPhone 13 - red case', place: 'Food Court Sec 115', status: 'Unclaimed' }
  ]);
  const [activeTab, setActiveTab] = useState<'tasks' | 'incidents' | 'lost' | 'chat'>('tasks');

  // Forms states
  const [incTitle, setIncTitle] = useState('');
  const [incLoc, setIncLoc] = useState('');
  const [incPriority, setIncPriority] = useState<'Low' | 'Medium' | 'High' | 'Critical'>('Medium');
  
  const [lfItem, setLfItem] = useState('');
  const [lfLoc, setLfLoc] = useState('');

  // Chat states
  const [chatMessages, setChatMessages] = useState([
    { id: 'c-1', sender: 'coord', text: 'Attention all volunteers: Crowd density at Gate B is peaking. Please direct fans to Gate C.', time: '17:35' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleTaskStatusChange = (taskId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'Pending' ? 'In Progress' : currentStatus === 'In Progress' ? 'Completed' : 'Pending';
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: nextStatus } : t));
  };

  const createIncident = () => {
    if (!incTitle.trim() || !incLoc.trim()) return;
    const newInc: IncidentReport = {
      id: `inc-${Date.now()}`,
      title: incTitle,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Open',
      priority: incPriority,
      location: incLoc,
      reportedBy: 'Vol. Active User'
    };
    setIncidents(prev => [newInc, ...prev]);
    setIncTitle('');
    setIncLoc('');
    alert("🚨 Incident report submitted to organizers successfully.");
  };

  const createLostItem = () => {
    if (!lfItem.trim() || !lfLoc.trim()) return;
    setLostItems(prev => [
      { id: `lf-${Date.now()}`, item: lfItem, place: lfLoc, status: 'Unclaimed' },
      ...prev
    ]);
    setLfItem('');
    setLfLoc('');
    alert("💼 Lost property item registered. Added to central directory.");
  };

  const sendChatMessage = () => {
    if (!chatInput.trim()) return;
    const userMsg = {
      id: `c-u-${Date.now()}`,
      sender: 'user',
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');

    // Coordinator mock auto-reply
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        {
          id: `c-c-${Date.now()}`,
          sender: 'coord',
          text: 'Acknowledged. Backup volunteers are heading to your corridor now.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      {/* Navigation Tabs (Sidebar Layout) */}
      <div className="lg:col-span-1 space-y-5">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-4">
            <UserCheck className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Volunteer Center</h3>
          </div>

          <div className="flex flex-col gap-2">
            {[
              { id: 'tasks', label: 'Assigned Tasks', icon: ClipboardList },
              { id: 'incidents', label: 'Incident Reports', icon: AlertCircle },
              { id: 'lost', label: 'Lost & Found Log', icon: HelpCircle },
              { id: 'chat', label: 'Coordinator Chat', icon: MessageSquare }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-left flex items-center justify-between transition-all ${
                    activeTab === tab.id
                      ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
                      : 'bg-white/5 border-transparent text-gray-300 hover:bg-white/10'
                  } border`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="w-4 h-4" /> {tab.label}
                  </span>
                  {tab.id === 'incidents' && incidents.filter(i => i.status === 'Open').length > 0 && (
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Volunteer Guidelines */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-purple-500/20`}>
          <span className="text-[9px] uppercase font-black text-purple-400 tracking-wider">AI Task Dispatcher</span>
          <h4 className="font-extrabold text-sm mt-1 mb-2 font-outfit">Shift Operations Tip</h4>
          <p className="text-xs leading-relaxed opacity-85">
            "We notice high traffic towards the concessions near section 114. If your assigned task is complete, please assist with line layout."
          </p>
        </div>
      </div>

      {/* Dynamic Content Panel */}
      <div className="lg:col-span-2">
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5 min-h-[50vh] flex flex-col justify-between`}>
          
          {/* 1. Tasks Panel */}
          {activeTab === 'tasks' && (
            <div className="space-y-4 flex-1">
              <h4 className="font-extrabold text-sm font-outfit mb-3 text-white uppercase tracking-wider">Assigned Task List</h4>
              <div className="space-y-3">
                {tasks.map(task => (
                  <div key={task.id} className="p-3.5 bg-slate-900/40 border border-white/5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div>
                      <h5 className="font-bold text-white font-outfit">{task.title}</h5>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold mt-0.5">{task.time} &bull; {task.location}</span>
                    </div>
                    <button
                      onClick={() => handleTaskStatusChange(task.id, task.status)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all shrink-0 ${
                        task.status === 'Completed'
                          ? 'bg-emerald-600/25 text-emerald-400 border border-emerald-500/20'
                          : task.status === 'In Progress'
                            ? 'bg-yellow-600/25 text-yellow-400 border border-yellow-500/20'
                            : 'bg-white/5 text-gray-400 border border-white/5'
                      } border`}
                    >
                      {task.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. Incidents Panel */}
          {activeTab === 'incidents' && (
            <div className="space-y-5 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Active Incident List */}
                <div className="space-y-3">
                  <h4 className="font-extrabold text-xs font-outfit text-white uppercase tracking-wider">Active Incident Tickets</h4>
                  <div className="space-y-2 max-h-[30vh] overflow-y-auto pr-1">
                    {incidents.map(inc => (
                      <div key={inc.id} className="p-3 bg-slate-900/40 border border-white/5 rounded-xl text-xs space-y-1.5">
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-white block truncate max-w-[150px]">{inc.title}</span>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                            inc.priority === 'Critical' || inc.priority === 'High' ? 'text-red-400 bg-red-500/10' : 'text-gray-400 bg-white/5'
                          }`}>
                            {inc.priority}
                          </span>
                        </div>
                        <div className="flex justify-between text-[9px] text-gray-500 font-bold uppercase">
                          <span>{inc.location}</span>
                          <span>{inc.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Report Form */}
                <div className="space-y-3.5 bg-white/5 p-4 rounded-xl border border-white/5">
                  <h4 className="font-extrabold text-xs font-outfit text-white uppercase tracking-wider flex items-center gap-1">
                    <ShieldAlert className="w-4 h-4 text-red-500" /> Dispatch New Incident
                  </h4>
                  <div>
                    <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Issue Title</label>
                    <input
                      type="text"
                      placeholder="e.g., Spill, Medical Request, Scan Error"
                      value={incTitle}
                      onChange={(e) => setIncTitle(e.target.value)}
                      className={`w-full p-2 rounded-lg text-xs border focus:outline-none transition-all ${
                        darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-purple-500' : 'bg-white border-black/10 focus:border-purple-500'
                      }`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Location</label>
                      <input
                        type="text"
                        placeholder="e.g., Section 114"
                        value={incLoc}
                        onChange={(e) => setIncLoc(e.target.value)}
                        className={`w-full p-2 rounded-lg text-xs border focus:outline-none transition-all ${
                          darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-purple-500' : 'bg-white border-black/10 focus:border-purple-500'
                        }`}
                      />
                    </div>
                    <div>
                      <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Priority</label>
                      <select
                        value={incPriority}
                        onChange={(e) => setIncPriority(e.target.value as any)}
                        className={`w-full p-2 rounded-lg text-xs border transition-all ${
                          darkMode ? 'bg-slate-900 border-white/10 text-white' : 'bg-white border-black/10 text-slate-800'
                        } focus:outline-none`}
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={createIncident}
                    className="w-full py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md"
                  >
                    Send to Control Room
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 3. Lost & Found Panel */}
          {activeTab === 'lost' && (
            <div className="space-y-5 flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Lost property list */}
                <div className="space-y-3">
                  <h4 className="font-extrabold text-xs font-outfit text-white uppercase tracking-wider">Lost & Found Log</h4>
                  <div className="space-y-2 max-h-[30vh] overflow-y-auto pr-1">
                    {lostItems.map(item => (
                      <div key={item.id} className="p-3 bg-slate-900/40 border border-white/5 rounded-xl flex justify-between items-center text-xs">
                        <div>
                          <span className="font-bold text-white block">{item.item}</span>
                          <span className="text-[9px] text-gray-500 block uppercase font-bold mt-0.5">Found at: {item.place}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase border ${
                          item.status === 'Claimed'
                            ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                            : 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Log Item Form */}
                <div className="space-y-3.5 bg-white/5 p-4 rounded-xl border border-white/5">
                  <h4 className="font-extrabold text-xs font-outfit text-white uppercase tracking-wider">Log Recovered Item</h4>
                  <div>
                    <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Item Description</label>
                    <input
                      type="text"
                      placeholder="e.g., wallet, bag, keys, scarf"
                      value={lfItem}
                      onChange={(e) => setLfItem(e.target.value)}
                      className={`w-full p-2 rounded-lg text-xs border focus:outline-none transition-all ${
                        darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-purple-500' : 'bg-white border-black/10 focus:border-purple-500'
                      }`}
                    />
                  </div>
                  <div>
                    <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Location Found</label>
                    <input
                      type="text"
                      placeholder="e.g., Section 114 Row G"
                      value={lfLoc}
                      onChange={(e) => setLfLoc(e.target.value)}
                      className={`w-full p-2 rounded-lg text-xs border focus:outline-none transition-all ${
                        darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-purple-500' : 'bg-white border-black/10 focus:border-purple-500'
                      }`}
                    />
                  </div>
                  <button
                    onClick={createLostItem}
                    className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-md"
                  >
                    Log Item
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 4. Coordinator Chat Panel */}
          {activeTab === 'chat' && (
            <div className="flex-1 flex flex-col h-[40vh] justify-between">
              <h4 className="font-extrabold text-sm font-outfit text-white uppercase tracking-wider mb-2">Coordinator Broadcast</h4>
              
              <div className="flex-1 p-3 bg-white/5 rounded-xl border border-white/5 overflow-y-auto space-y-3 mb-3">
                {chatMessages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-2.5 rounded-xl text-xs max-w-[80%] leading-relaxed ${
                      msg.sender === 'user' ? 'bg-purple-600 text-white rounded-tr-none' : 'bg-slate-900 text-gray-200 border border-white/5 rounded-tl-none'
                    }`}>
                      <p>{msg.text}</p>
                      <span className="text-[8px] text-gray-500 block text-right mt-1 font-semibold">{msg.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask coordinator for guidance..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                  className={`flex-1 p-2 rounded-xl text-xs border focus:outline-none transition-all ${
                    darkMode ? 'bg-slate-900 border-white/10 text-white focus:border-purple-500' : 'bg-white border-black/10 focus:border-purple-500'
                  }`}
                />
                <button
                  onClick={sendChatMessage}
                  className="p-2 bg-purple-600 hover:bg-purple-500 rounded-xl text-white shadow-md"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
