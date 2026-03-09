import React from 'react';
import { NeonLoader } from './components/ui/NeonLoader';
import { useTelegramAuth } from './hooks/useTelegramAuth';

export default function App() {
  const { isLoading, isAuthenticated, error, user } = useTelegramAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center p-4">
        <NeonLoader text="Syncing with Telegram Core..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0f0f13] flex items-center justify-center p-4">
        <div className="border border-red-500 bg-red-500/10 p-6 rounded-xl max-w-md w-full text-center">
          <h2 className="text-red-500 text-xl font-bold mb-2">Authentication Error</h2>
          <p className="text-slate-100">{error}</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated && user) {
    const displayName = user.username || user.first_name || 'Gamer';
    
    return (
      <div className="min-h-screen bg-[#0f0f13] text-slate-100 flex flex-col items-center justify-center p-6">
        <div className="max-w-2xl w-full text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Welcome back, <br />
            <span className="bg-gradient-to-r from-[#00ff00] to-emerald-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(0,255,0,0.5)]">
              {displayName}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 font-medium">
            The safest place to trade gaming accounts in Somalia.
          </p>
          
          <button className="mt-8 px-8 py-4 bg-[#00ff00]/10 border border-[#00ff00] text-[#00ff00] font-bold text-lg rounded-xl hover:bg-[#00ff00]/20 hover:shadow-[0_0_20px_#00ff00] transition-all duration-300 transform hover:scale-105">
            Browse Marketplace
          </button>
        </div>
      </div>
    );
  }

  return null;
}
