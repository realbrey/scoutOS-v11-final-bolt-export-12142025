import { useNavigate } from 'react-router-dom';
import { Brain, TrendingUp, Target, Zap, Shield, LineChart, ArrowRight, Music } from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();

  const handleStartDemo = () => {
    navigate('/app/scanner');
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <nav className="border-b border-slate-800 bg-slate-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Music className="w-6 h-6 text-emerald-500" />
              <span className="text-xl font-bold text-white">ScoutOS</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleStartDemo}
                className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={handleStartDemo}
                className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
              >
                START DEMO
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section 
        className="relative overflow-hidden bg-slate-900 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/futuristic-music-bg.png')" }}
      >
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-slate-900/60"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full mb-8 backdrop-blur-sm">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-emerald-400 text-sm font-semibold">AI-Powered Music Intelligence</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              The AI Engine for <span className="text-emerald-400">Music</span>
              <br />
              <span className="text-emerald-400">Asset Arbitrage</span>
            </h1>

            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
              Find the next viral track before the market does. Scout, analyze, and acquire undervalued music rights with precision.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleStartDemo}
                className="group w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white text-base font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                START DEMO
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={handleStartDemo}
                className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-base font-semibold rounded-lg transition-colors border border-white/20"
              >
                Sign In
              </button>
            </div>

            <p className="text-slate-400 text-sm mt-6">
              No credit card required. Start analyzing in seconds.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div 
              className="rounded-xl p-6 border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 backdrop-blur-md"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            >
              <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">AI-Powered Insights</h3>
              <p className="text-slate-300">
                Real-time market analysis and predictive modeling to spot opportunities before they trend.
              </p>
            </div>

            <div 
              className="rounded-xl p-6 border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 backdrop-blur-md"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            >
              <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-orange-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Sync Detection</h3>
              <p className="text-slate-300">
                Track placements across TV, film, and streaming platforms in real-time.
              </p>
            </div>

            <div 
              className="rounded-xl p-6 border border-slate-700/50 hover:border-emerald-500/50 transition-all duration-300 backdrop-blur-md"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            >
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <LineChart className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Deal Pipeline</h3>
              <p className="text-slate-300">
                Manage your entire acquisition process from scouting to closing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 bg-slate-950">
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

      <section className="relative py-20 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-12 shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Find Your Next Big Play?
            </h2>
            <p className="text-lg text-emerald-100 mb-8">
              Join the platform that's changing how music rights are discovered and acquired.
            </p>
            <button
              onClick={handleStartDemo}
              className="px-8 py-3.5 bg-white hover:bg-slate-100 text-emerald-700 text-base font-semibold rounded-lg transition-colors inline-flex items-center gap-2"
            >
              START DEMO
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <footer className="py-8 bg-slate-900 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Music className="w-5 h-5 text-emerald-500" />
              <span className="text-lg font-bold text-white">ScoutOS</span>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; 2024 ScoutOS. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

