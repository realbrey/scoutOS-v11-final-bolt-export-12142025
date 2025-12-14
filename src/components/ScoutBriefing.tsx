import { Brain, ArrowRight, TrendingUp, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

export function ScoutBriefing() {
  const [isExpanded, setIsExpanded] = useState(false);

  const insights = [
    {
      priority: 'critical',
      icon: TrendingUp,
      title: 'High Velocity Detected',
      message: "Detected high velocity on 'Running Up That Hill' (+125%). Recommend immediate outreach to publisher Sony/ATV.",
      action: 'Contact Publisher',
    },
    {
      priority: 'high',
      icon: AlertTriangle,
      title: 'Arbitrage Opportunity',
      message: "'Midnight City' is trading at 14.2% yield, 6% above market average. Current seller motivation is high.",
      action: 'View Analysis',
    },
    {
      priority: 'medium',
      icon: Brain,
      title: 'Sync Momentum Building',
      message: "'Murder on the Dancefloor' gained 450% velocity after Saltburn placement. Similar songs in catalog may benefit.",
      action: 'Find Similar',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'from-emerald-900 to-green-900 border-emerald-500/50';
      case 'high':
        return 'from-emerald-900 to-teal-900 border-emerald-500/50';
      case 'medium':
        return 'from-blue-900 to-indigo-900 border-blue-500/50';
      default:
        return 'from-slate-900 to-slate-800 border-slate-500/50';
    }
  };

  const mainInsight = insights[0];
  const IconComponent = mainInsight.icon;

  return (
    <div className="mb-6">
      <div
        className={`relative overflow-hidden bg-gradient-to-r ${getPriorityColor(
          mainInsight.priority
        )} border-2 rounded-lg shadow-2xl transition-all duration-300 ${
          isExpanded ? 'max-h-[600px]' : 'max-h-[140px]'
        }`}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>

        <div className="relative p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Brain className="w-8 h-8 text-white animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"></div>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white/80 uppercase tracking-wider">
                  Scout AI Online
                </h3>
                <p className="text-xs text-white/60 mt-0.5">3 new anomalies detected</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded text-xs font-bold text-white uppercase">
                Live
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 mb-4 px-1">
            <IconComponent className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
            <div className="flex-1 pr-2">
              <h4 className="text-base font-bold text-white mb-2">{mainInsight.title}</h4>
              <p className="text-sm text-white/90 leading-relaxed pr-1">{mainInsight.message}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold rounded-lg transition-all hover:scale-[1.02]">
              <ArrowRight className="w-4 h-4" />
              {mainInsight.action}
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold rounded-lg transition-all"
            >
              {isExpanded ? 'Show Less' : 'View All Insights'}
            </button>
          </div>

          {isExpanded && (
            <div className="mt-6 pt-6 border-t border-white/20 space-y-3 animate-in fade-in duration-300">
              {insights.slice(1).map((insight, index) => {
                const Icon = insight.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
                  >
                    <Icon className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h5 className="text-sm font-bold text-white mb-1">{insight.title}</h5>
                      <p className="text-xs text-white/80 mb-2">{insight.message}</p>
                      <button className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-white/80 transition-colors">
                        {insight.action} <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
