import React, { useState } from 'react';
import { PLANIGO_LOGO } from '../constants';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate auth delay
    setTimeout(() => {
      if (email === 'ceo@spotonstartup.us' && password === 'Abhiram2026planigo@#') {
        onLogin();
      } else {
        setError('Invalid workspace credentials. Please check your email or password.');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="w-full max-w-md animate-in zoom-in duration-500">
      <div className="glass rounded-3xl p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-cyan-500" />
        
        <div className="mb-10 text-center">
          <div className="relative inline-block mb-6 group">
            <div className="absolute -inset-4 bg-indigo-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img 
              src={PLANIGO_LOGO} 
              className="relative w-20 h-20 object-contain transform transition-transform duration-500 group-hover:scale-110" 
              alt="Planigo Logo" 
            />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Workspace Login</h2>
          <p className="text-gray-400 text-sm">Access the Planigo virtual office ecosystem.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium animate-in fade-in slide-in-from-top-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-1">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500/50 transition-all placeholder:text-gray-700"
              placeholder="name@planigo.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500/50 transition-all placeholder:text-gray-700"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold transition-all transform active:scale-[0.98] shadow-lg shadow-indigo-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                <span>Authorizing...</span>
              </>
            ) : (
              "Authorize Entry"
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            Forgot credentials? Contact <a href="#" className="text-indigo-400 hover:underline">IT Support</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;