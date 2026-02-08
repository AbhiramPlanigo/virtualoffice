
import React, { useState, useEffect } from 'react';
import { getOfficeBriefing } from '../services/geminiService';
import { MOCK_USER, TEAM_MEMBERS, TASKS } from '../constants';

const VirtualAssistant: React.FC = () => {
  const [briefing, setBriefing] = useState<string>('Initializing assistant...');

  useEffect(() => {
    const fetchBriefing = async () => {
      const onlineCount = TEAM_MEMBERS.filter(m => m.status === 'online').length;
      const result = await getOfficeBriefing(MOCK_USER.name, TASKS.length, onlineCount);
      setBriefing(result || "Welcome back!");
    };
    fetchBriefing();
  }, []);

  return (
    <div className="glass rounded-2xl p-6 mb-8 border-l-4 border-indigo-500">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
        <h3 className="text-sm font-semibold uppercase tracking-wider text-indigo-400">AI Workspace Briefing</h3>
      </div>
      <p className="text-lg text-gray-200 leading-relaxed font-medium">
        {briefing}
      </p>
    </div>
  );
};

export default VirtualAssistant;
