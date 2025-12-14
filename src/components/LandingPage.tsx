import { useState } from 'react';
import { Brain, TrendingUp, Target, Zap, Shield, LineChart, ArrowRight, Music } from 'lucide-react';
import { AuthForm } from './AuthForm';

export function LandingPage() {
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');

  const openAuth = (mode: 'signup' | 'login') => {
    setAuthMode(mode);
    setShowAuth(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="border-b border-slate-700/50 backdrop-blur-md bg-slate-900/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Music className="w-8 h-8 text-emerald-500" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
              </div>
              <span className="text-2xl font-bold text-white">ScoutOS</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => openAuth('login')}
                className="px-6 py-2 text-slate-300 hover:text-white font-semibold transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => openAuth('signup')}
                className="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full mb-8">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-400 text-sm font-semibold">AI-Powered Music Intelligence</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              The AI Engine for <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Music Asset Arbitrage</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-300 mb-12 leading-relaxed">
              Find the next viral track before the market does. Scout, analyze, and acquire undervalued music rights with precision.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => openAuth('signup')}
                className="group w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-lg font-bold rounded-xl shadow-2xl hover:shadow-emerald-500/50 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Start Scouting for Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => openAuth('login')}
                className="w-full sm:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white text-lg font-bold rounded-xl border border-slate-700 transition-all duration-200"
              >
                Sign In
              </button>
            </div>

            <p className="text-slate-500 text-sm mt-6">
              No credit card required. Start analyzing in seconds.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">AI-Powered Insights</h3>
              <p className="text-slate-400">
                Real-time market analysis and predictive modeling to spot opportunities before they trend.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Sync Detection</h3>
              <p className="text-slate-400">
                Track placements across TV, film, and streaming platforms in real-time.
              </p>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center mb-4">
                <LineChart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Deal Pipeline</h3>
              <p className="text-slate-400">
                Manage your entire acquisition process from scouting to closing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-slate-950/50 py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Everything You Need to Win
            </h2>
            <p className="text-xl text-slate-400">
              Professional-grade tools for music rights arbitrage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Target className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Buyer Matching</h3>
                <p className="text-slate-400 text-sm">
                  Connect with the right buyers based on genre preferences and acquisition history.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Velocity Tracking</h3>
                <p className="text-slate-400 text-sm">
                  Monitor streaming momentum and identify breakout potential in real-time.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Rights Analysis</h3>
                <p className="text-slate-400 text-sm">
                  Assess fragmentation risk and ownership structures before making offers.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <LineChart className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Commission Calculator</h3>
                <p className="text-slate-400 text-sm">
                  Model deal economics and waterfall distributions with precision.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Market Scanner</h3>
                <p className="text-slate-400 text-sm">
                  Automated alerts on pricing anomalies and arbitrage opportunities.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">AI Scout Assistant</h3>
                <p className="text-slate-400 text-sm">
                  Natural language queries to analyze deals and extract insights instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-12 shadow-2xl border border-emerald-500/50">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Find Your Next Big Play?
            </h2>
            <p className="text-lg text-emerald-100 mb-8">
              Join the platform that's changing how music rights are discovered and acquired.
            </p>
            <button
              onClick={() => openAuth('signup')}
              className="px-8 py-4 bg-white hover:bg-slate-100 text-emerald-700 text-lg font-bold rounded-xl shadow-xl transition-all duration-200 inline-flex items-center gap-2"
            >
              Start Scouting for Free
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Music className="w-6 h-6 text-emerald-500" />
              <span className="text-lg font-bold text-white">ScoutOS</span>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; 2024 ScoutOS. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <AuthForm isOpen={showAuth} onClose={() => setShowAuth(false)} initialMode={authMode} />
    </div>
  );
}
