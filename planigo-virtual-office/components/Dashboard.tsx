
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TEAM_MEMBERS, MOCK_USER, PLANIGO_LOGO } from '../constants';
import VirtualAssistant from './VirtualAssistant';
import SpatialOffice from './SpatialOffice';
import { ProjectCenter } from './ProjectCenter';

const data = [
  { name: 'Mon', tasks: 4 },
  { name: 'Tue', tasks: 7 },
  { name: 'Wed', tasks: 5 },
  { name: 'Thu', tasks: 8 },
  { name: 'Fri', tasks: 6 },
];

const activityData = [
  { time: '9am', activity: 20 },
  { time: '11am', activity: 45 },
  { time: '1pm', activity: 30 },
  { time: '3pm', activity: 70 },
  { time: '5pm', activity: 50 },
];

const Dashboard: React.FC = () => {
  const [isOfficeFullScreen, setIsOfficeFullScreen] = useState(false);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className={`min-h-screen p-4 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700 ${isOfficeFullScreen ? 'h-screen overflow-hidden' : ''}`}>
      {/* Header */}
      {!isOfficeFullScreen && (
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src={PLANIGO_LOGO} className="w-12 h-12 object-contain" alt="Planigo Logo" />
            <div>
              <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 uppercase tracking-tight">
                {greeting}, {MOCK_USER.name}
              </h1>
              <p className="text-gray-400 mt-1 text-sm font-medium">Global presence: Connected & Live.</p>
            </div>
          </div>
          
          <div className="flex gap-4 items-center glass px-5 py-3 rounded-2xl">
            <div className="flex -space-x-3">
              {TEAM_MEMBERS.slice(0, 5).map(m => (
                <img key={m.id} src={m.avatar} className="w-9 h-9 rounded-full border-2 border-gray-950" alt={m.name} />
              ))}
              <div className="w-9 h-9 rounded-full bg-indigo-600 border-2 border-gray-950 flex items-center justify-center text-[10px] font-black text-white">+{TEAM_MEMBERS.length - 5}</div>
            </div>
            <div className="h-5 w-[1px] bg-white/10" />
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
              <span className="text-xs font-black uppercase tracking-widest text-white/70">SYNCED</span>
            </div>
          </div>
        </header>
      )}

      {/* AI Assistant Section */}
      {!isOfficeFullScreen && <VirtualAssistant />}

      {/* Grid Layout */}
      <div className={`grid grid-cols-1 lg:grid-cols-3 gap-8 ${isOfficeFullScreen ? 'fixed inset-0 z-[100] p-0 m-0' : ''}`}>
        
        {/* Left Column: Metrics, Charts & Projects */}
        {!isOfficeFullScreen && (
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MetricCard label="Tasks Done" value="28" trend="+12%" />
              <MetricCard label="Hours Tracked" value="142" trend="+5%" />
              <MetricCard label="Team Pulse" value="94%" trend="Stable" />
              <MetricCard label="Active Sprint" value="72%" trend="-2%" />
            </div>

            <div className="glass rounded-3xl p-8 border-white/5">
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                  <h3 className="font-bold text-xl text-white tracking-tight">Productivity Matrix</h3>
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">Cross-department performance</span>
                </div>
                <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs font-bold text-gray-400 focus:outline-none focus:border-indigo-500 transition-colors">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                </select>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="name" stroke="#6b7280" fontSize={11} fontWeight={600} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#6b7280" fontSize={11} fontWeight={600} tickLine={false} axisLine={false} dx={-10} />
                    <Tooltip 
                      cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                      contentStyle={{ backgroundColor: '#030712', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '12px' }}
                      itemStyle={{ color: '#818cf8', fontWeight: 'bold', fontSize: '12px' }}
                      labelStyle={{ color: '#fff', marginBottom: '4px', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="tasks" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Dynamic Project Center */}
            <ProjectCenter />

            <div className="glass rounded-3xl p-8 border-white/5">
              <h3 className="font-bold text-white mb-6 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Activity Velocity
              </h3>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activityData}>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#030712', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    />
                    <Line type="monotone" dataKey="activity" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6', strokeWidth: 0 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Right Column: Spatial Office Monitoring Thumbnail */}
        <div className={`flex flex-col ${isOfficeFullScreen ? 'fixed inset-0 z-[101] bg-[#030712] p-6' : 'glass rounded-3xl p-6 h-fit border-white/5 self-start'}`}>
          {!isOfficeFullScreen && (
            <div className="flex items-center justify-between mb-6 px-1">
              <div className="flex flex-col">
                <h3 className="font-bold text-lg text-white tracking-tight">Virtual Floor</h3>
                <span className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-black mt-0.5">Live Monitoring</span>
              </div>
              <div className="px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest animate-pulse">Synced</span>
              </div>
            </div>
          )}
          
          <div className={`relative ${isOfficeFullScreen ? 'flex-1 min-h-0' : 'h-[460px] rounded-2xl overflow-hidden border border-white/5 group'}`}>
             {!isOfficeFullScreen && (
               <div className="absolute inset-0 z-10 pointer-events-none border-2 border-indigo-500/10 rounded-2xl group-hover:border-indigo-500/30 transition-colors" />
             )}
            <SpatialOffice 
              isFullScreen={isOfficeFullScreen} 
              onToggleFullScreen={() => setIsOfficeFullScreen(!isOfficeFullScreen)} 
            />
          </div>

          {!isOfficeFullScreen && (
            <div className="mt-6">
              <button 
                onClick={() => setIsOfficeFullScreen(true)}
                className="w-full py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all group flex items-center justify-center gap-3 active:scale-[0.98]"
              >
                <svg className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                Enter Virtual Floor
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Background Blur for FullScreen Mode */}
      {isOfficeFullScreen && (
        <div className="fixed inset-0 bg-[#030712]/95 backdrop-blur-3xl z-[90]" />
      )}
    </div>
  );
};

const MetricCard: React.FC<{ label: string; value: string; trend: string }> = ({ label, value, trend }) => (
  <div className="glass rounded-3xl p-5 flex flex-col justify-between hover:bg-white/[0.05] transition-all cursor-default border-white/5 group">
    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 group-hover:text-indigo-400 transition-colors">{label}</span>
    <div className="mt-3 flex items-baseline justify-between">
      <span className="text-3xl font-black text-white tracking-tighter">{value}</span>
      <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${trend.startsWith('+') ? 'text-green-500 bg-green-500/10' : 'text-gray-400 bg-white/5'}`}>
        {trend}
      </span>
    </div>
  </div>
);

export default Dashboard;
