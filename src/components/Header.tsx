import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, DollarSign, Target, Radio, Menu, LogOut, User } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';
import { generateSignals, Signal } from '../utils/signals';
import { usePipelineData } from '../hooks/usePipelineData';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

interface HeaderProps {
  filteredData: CatalogItem[];
  onOpenMobileMenu: () => void;
}

export function Header({ filteredData, onOpenMobileMenu }: HeaderProps) {
  const { data: pipelineItems } = usePipelineData();
  const [signals, setSignals] = useState<Signal[]>([]);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setSignals(generateSignals(8));
    const interval = setInterval(() => {
      setSignals(generateSignals(8));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleExit = () => {
    navigate('/');
  };

  const totalDeals = filteredData.length;
  const pipelineValue = filteredData.reduce((sum, item) => sum + item.value, 0);
  const avgYield = filteredData.length > 0
    ? filteredData.reduce((sum, item) => sum + item.share, 0) / filteredData.length
    : 0;

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const pipelineData = [
    {
      name: 'Lead',
      count: pipelineItems.filter((item) => {
        const status = item.catalogItem?.status?.toLowerCase();
        return status === 'lead';
      }).length,
      fill: '#3b82f6', // blue-500
    },
    {
      name: 'Target',
      count: pipelineItems.filter((item) => {
        const status = item.catalogItem?.status?.toLowerCase();
        return status === 'target';
      }).length,
      fill: '#10b981', // emerald-500
    },
    {
      name: 'Blocked',
      count: pipelineItems.filter((item) => {
        const status = item.catalogItem?.status?.toLowerCase();
        return status === 'blocked';
      }).length,
      fill: '#ef4444', // red-500
    },
  ];

  return (
    <div className="bg-slate-100/80 dark:bg-slate-900/50 backdrop-blur-md border-b border-slate-300 dark:border-slate-800 shadow-xl">
      <div className="bg-slate-200/50 dark:bg-black/50 text-slate-900 dark:text-white overflow-hidden border-b border-slate-300 dark:border-slate-800">
        <div className="flex items-center gap-3 px-4 py-2">
          <Radio className="w-4 h-4 text-emerald-500 dark:text-emerald-400 animate-pulse drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
            Live Signals
          </span>
        </div>
        <div className="relative overflow-hidden h-10 w-full">
          <div className="absolute whitespace-nowrap animate-marquee flex items-center gap-8 py-2 will-change-transform">
            {signals.concat(signals).concat(signals).map((signal, index) => (
              <span key={`${signal.id}-${index}`} className="text-sm font-medium px-4 text-slate-700 dark:text-slate-300 inline-block">
                {signal.message}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3 md:p-6">
        <div className="flex items-center justify-between gap-3 mb-3 md:mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenMobileMenu}
              className="md:hidden p-2 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-800 transition-colors touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 text-slate-700 dark:text-slate-300" />
            </button>
            <h2 className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Deal Room</h2>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="p-2 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-800 transition-colors flex items-center gap-2"
              aria-label="User menu"
            >
              <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                <User className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-300 dark:border-slate-700 z-50">
                <button
                  onClick={handleExit}
                  className="w-full px-4 py-3 text-left text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Exit Demo
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 md:gap-6">
          <div className="lg:col-span-3 flex md:grid md:grid-cols-3 gap-2 md:gap-4 overflow-x-auto pb-2 -mx-3 px-3 md:mx-0 md:px-0 snap-x snap-mandatory">
            <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-slate-300 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500/50 transition-all flex-shrink-0 w-[160px] md:w-auto snap-start">
              <div className="flex flex-row items-center justify-between gap-2 md:gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-400 mb-0.5 md:mb-1 truncate">Total Deals</p>
                  <p className="text-lg md:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{totalDeals}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                  <Target className="w-5 h-5 md:w-6 md:h-6 text-blue-500 dark:text-blue-400" strokeWidth={2} />
                </div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-slate-300 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-400/50 transition-all shadow-[0_0_20px_rgba(16,185,129,0.15)] flex-shrink-0 w-[160px] md:w-auto snap-start">
              <div className="flex flex-row items-center justify-between gap-2 md:gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-400 mb-0.5 md:mb-1 truncate">Pipeline Value</p>
                  <p className="text-base md:text-xl lg:text-2xl font-bold text-emerald-600 dark:text-emerald-400 tracking-tight truncate">{formatCurrency(pipelineValue)}</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-emerald-500/30">
                  <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-emerald-500 dark:text-emerald-400" strokeWidth={2} />
                </div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-lg p-3 md:p-4 border border-slate-300 dark:border-slate-700 hover:border-amber-400 dark:hover:border-amber-500/50 transition-all flex-shrink-0 w-[160px] md:w-auto snap-start">
              <div className="flex flex-row items-center justify-between gap-2 md:gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs md:text-sm font-medium text-slate-600 dark:text-slate-400 mb-0.5 md:mb-1 truncate">Avg Share</p>
                  <p className="text-lg md:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{avgYield.toFixed(1)}%</p>
                </div>
                <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-500/20 rounded-lg flex items-center justify-center flex-shrink-0 border border-amber-500/30">
                  <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-amber-500 dark:text-amber-400" strokeWidth={2} />
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:block lg:col-span-2 bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 border border-slate-300 dark:border-slate-700">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3 tracking-tight">Pipeline Health</h3>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={pipelineData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {pipelineData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
