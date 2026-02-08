import React from 'react';
import { PLANIGO_LOGO } from '../constants';

interface HeroProps {
  onLoginClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onLoginClick }) => {
  return (
    <div className="relative pt-20 pb-16 md:pt-32 md:pb-32 overflow-hidden flex flex-col items-center">
      {/* Decorative blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse" />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-orange-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse delay-700" />

      <div className="relative z-10 text-center max-w-4xl px-4">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold tracking-widest mb-8">
          <img src={PLANIGO_LOGO} className="w-4 h-4 object-contain" alt="Mini Logo" />
          <div className="flex gap-2">
            <span className="text-white">Planigo</span>
            <span className="text-indigo-400 uppercase">VIRTUAL OFFICE V1.0</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse ml-1" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8">
          The future of <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-purple-400 to-cyan-400">
            collaborative work
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          The unified employee management system for Planigo. 
          Bridging the gap between physical distance and team synergy with AI-driven presence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <button 
            onClick={onLoginClick}
            className="px-8 py-4 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-xl shadow-indigo-600/20 transform hover:-translate-y-1"
          >
            Enter Workspace
          </button>
          <button className="px-8 py-4 rounded-full glass hover:bg-white/10 text-white font-semibold transition-all border border-gray-700">
            Explore Features
          </button>
        </div>

        {/* Demo Preview Card */}
        <div className="relative mx-auto w-full max-w-5xl group">
          <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 via-purple-500 to-cyan-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative glass rounded-[2rem] overflow-hidden shadow-2xl border border-white/10">
            <div className="h-12 bg-gray-900/50 border-b border-white/5 flex items-center px-6 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/30" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/30" />
              <div className="w-3 h-3 rounded-full bg-green-500/30" />
              <div className="flex-1 text-center text-xs text-gray-600 font-medium">internal.planigo.in</div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
              className="w-full aspect-[16/10] object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000" 
              alt="Dashboard Preview" 
            />
            {/* Overlay Demo Mockup UI */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="glass p-8 rounded-2xl w-3/4 max-w-lg shadow-2xl scale-90 md:scale-100 backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-6">
                       <img src={PLANIGO_LOGO} className="w-8 h-8 object-contain" alt="Mockup Logo" />
                       <div className="h-4 w-32 bg-white/20 rounded" />
                    </div>
                    <div className="space-y-3">
                        <div className="h-2 w-full bg-white/10 rounded" />
                        <div className="h-2 w-4/5 bg-white/10 rounded" />
                        <div className="h-2 w-2/3 bg-white/10 rounded" />
                    </div>
                    <div className="mt-8 flex gap-2">
                        <div className="h-10 w-10 rounded-full bg-white/10" />
                        <div className="h-10 w-10 rounded-full bg-white/10" />
                        <div className="h-10 w-10 rounded-full bg-white/10" />
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;