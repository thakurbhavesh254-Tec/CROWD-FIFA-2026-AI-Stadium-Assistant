import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, LineChart, Line 
} from 'recharts';
import { 
  Users, AlertTriangle, ShieldCheck, HeartPulse, Bus, 
  Sparkles, CheckCircle2, ChevronRight, Lock 
} from 'lucide-react';

interface OrganizerProps {
  darkMode: boolean;
}

const VISITOR_FLOW_DATA = [
  { hour: '15:00', visitors: 8400 },
  { hour: '16:00', visitors: 19500 },
  { hour: '17:00', visitors: 34200 },
  { hour: '18:00', visitors: 58900 },
  { hour: '19:00', visitors: 78432 },
  { hour: '20:00', visitors: 80210 }
];

const GATE_VOLUME_DATA = [
  { name: 'Gate A', count: 12000, wait: 14 },
  { name: 'Gate B', count: 24500, wait: 28 },
  { name: 'Gate C', count: 8500, wait: 3 },
  { name: 'Gate D', count: 10200, wait: 5 },
  { name: 'Gate E', count: 6800, wait: 10 }
];

export const OrganizerDashboard: React.FC<OrganizerProps> = ({ darkMode }) => {
  const [activeActions, setActiveActions] = useState<string[]>([]);
  const [medicalRequests, setMedicalRequests] = useState([
    { id: 'med-1', type: 'Heat exhaustion', location: 'Sec 114 Row C', status: 'Dispatched' },
    { id: 'med-2', type: 'Asthma inhaler need', location: 'Gate C Entrance', status: 'Resolved' }
  ]);

  const toggleActionItem = (id: string) => {
    if (activeActions.includes(id)) {
      setActiveActions(prev => prev.filter(x => x !== id));
    } else {
      setActiveActions(prev => [...prev, id]);
    }
  };

  const aiOperationalInsights = [
    {
      id: 'op-1',
      title: 'Divert subway transfers from Gate B',
      desc: 'Gate B density has reached Critical. Deploy 5 shuttle buses to route arriving fans to Gate C auxiliary entrances.',
      actionLabel: 'Deploy Shuttle Bus Fleet'
    },
    {
      id: 'op-2',
      title: 'Prioritize wheelchair lane at Gate A',
      desc: 'Gate A is experiencing high counts of accessible guests. Move 3 volunteers from Gate E to assist boarding lanes.',
      actionLabel: 'Reassign Volunteers'
    },
    {
      id: 'op-3',
      title: 'Open Gate C reserve ticketing bays',
      desc: 'Auxiliary ticket bays are idle. Opening them now will reduce main ticket wait times from 3 minutes to under 1 minute.',
      actionLabel: 'Activate Gate Bays'
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in pb-8">
      
      {/* KPIs Grid - spanning 3 columns */}
      <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Attendance', val: '78,432 / 82,500', desc: 'MetLife Stadium capacity', icon: Users, color: 'text-blue-400' },
          { label: 'Active Medical Requests', val: medicalRequests.filter(m => m.status === 'Dispatched').length.toString(), desc: 'Response time: <2 mins', icon: HeartPulse, color: 'text-red-400' },
          { label: 'Security Egress Clearance', val: '98.4%', desc: 'Optimal evacuation state', icon: ShieldCheck, color: 'text-emerald-400' },
          { label: 'Transit Shuttles Live', val: '45 Buses', desc: 'Continuous loop routes', icon: Bus, color: 'text-purple-400' }
        ].map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className={`p-4 rounded-xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5 flex items-center justify-between`}>
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-400 block">{kpi.label}</span>
                <span className="text-xl font-black text-white font-outfit mt-1 block">{kpi.val}</span>
                <span className="text-[9px] text-gray-500 font-semibold block mt-0.5">{kpi.desc}</span>
              </div>
              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${kpi.color}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recharts Analytics Panel */}
      <div className="lg:col-span-2 space-y-5">
        
        {/* Visitor Hourly Entry Chart */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <h4 className="font-extrabold text-xs font-outfit text-white uppercase tracking-wider mb-4">Visitor Attendance Flow</h4>
          <div className="w-full h-64 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={VISITOR_FLOW_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="hour" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
                <Line type="monotone" dataKey="visitors" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gate Volumes Comparison */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <h4 className="font-extrabold text-xs font-outfit text-white uppercase tracking-wider mb-4">Gate Load Distribution</h4>
          <div className="w-full h-64 text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={GATE_VOLUME_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }} />
                <Bar dataKey="count" fill="#7e22ce" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* AI Action Items & Medical Lists */}
      <div className="lg:col-span-1 space-y-5">
        
        {/* AI Operations Advisor */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-purple-500/20`}>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">AI Operations Advisor</h3>
          </div>

          <div className="space-y-4">
            {aiOperationalInsights.map(insight => {
              const isApplied = activeActions.includes(insight.id);
              return (
                <div key={insight.id} className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-2">
                  <span className="font-bold text-xs text-white block font-outfit">{insight.title}</span>
                  <p className="text-[10.5px] leading-relaxed text-gray-400">{insight.desc}</p>
                  
                  <button
                    onClick={() => toggleActionItem(insight.id)}
                    className={`w-full py-1.5 rounded-lg text-[9px] font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-1 ${
                      isApplied
                        ? 'bg-emerald-600/25 text-emerald-400 border border-emerald-500/20'
                        : 'bg-purple-600 hover:bg-purple-500 text-white'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Action Implemented
                      </>
                    ) : (
                      <>
                        Implement Action <ChevronRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Medical / Security Dispatches */}
        <div className={`p-5 rounded-2xl ${darkMode ? 'glass' : 'glass-light'} border border-white/5`}>
          <div className="flex items-center gap-2 mb-3">
            <HeartPulse className="w-5 h-5 text-red-400" />
            <h3 className="font-extrabold text-sm font-outfit uppercase tracking-wider">Medical Dispatches</h3>
          </div>

          <div className="space-y-2.5">
            {medicalRequests.map(med => (
              <div key={med.id} className="p-3 bg-slate-900/40 border border-white/5 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <h5 className="font-bold text-white font-outfit">{med.type}</h5>
                  <span className="text-[9px] text-gray-500 block uppercase font-bold mt-0.5">{med.location}</span>
                </div>
                <button
                  onClick={() => {
                    setMedicalRequests(prev => prev.map(m => m.id === med.id ? { ...m, status: 'Resolved' } : m));
                    alert("Dispatch request marked as resolved.");
                  }}
                  className={`px-2.5 py-1 rounded text-[8px] font-bold uppercase transition-all ${
                    med.status === 'Resolved'
                      ? 'bg-emerald-600/25 text-emerald-400'
                      : 'bg-red-600/20 text-red-400 border border-red-500/30'
                  }`}
                >
                  {med.status}
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
