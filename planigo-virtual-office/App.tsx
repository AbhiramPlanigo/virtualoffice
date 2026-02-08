
import React, { useState } from 'react';
import Hero from './components/Hero';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { PLANIGO_LOGO } from './constants';

enum View {
  LANDING = 'landing',
  LOGIN = 'login',
  DASHBOARD = 'dashboard'
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LANDING);

  return (
    <div className="min-h-screen hero-gradient">
      {/* Global Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => setCurrentView(View.LANDING)}
          >
            <img 
              src={PLANIGO_LOGO} 
              className="w-8 h-8 object-contain group-hover:scale-105 transition-transform duration-300" 
              alt="Planigo Logo" 
            />
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-2xl tracking-tight text-white">
                Planigo
              </span>
              <span className="font-bold text-[10px] tracking-[0.2em] text-indigo-400 uppercase whitespace-nowrap">
                VIRTUAL OFFICE
              </span>
            </div>
          </div>
          
          {/* Links removed as per user request */}

          <div className="flex items-center gap-4">
            {currentView === View.DASHBOARD ? (
              <button 
                onClick={() => setCurrentView(View.LANDING)}
                className="px-4 py-2 rounded-full border border-gray-700 text-sm font-medium text-gray-300 hover:bg-white/5 transition-all hover:border-red-500/50"
              >
                Sign Out
              </button>
            ) : (
              <button 
                onClick={() => setCurrentView(View.LOGIN)}
                className="px-6 py-2 rounded-full bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20"
              >
                Log in
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-16">
        {currentView === View.LANDING && (
          <Hero onLoginClick={() => setCurrentView(View.LOGIN)} />
        )}
        
        {currentView === View.LOGIN && (
          <div className="min-h-[80vh] flex items-center justify-center px-4">
            <Login onLogin={() => setCurrentView(View.DASHBOARD)} />
          </div>
        )}

        {currentView === View.DASHBOARD && (
          <Dashboard />
        )}
      </main>

      {/* Footer (only on landing) */}
      {currentView === View.LANDING && (
        <footer className="py-12 border-t border-white/5 bg-gray-950/50">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-600 text-sm">
              Planigo Virtual Office System &copy; 2026
            </p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
