import { useState } from 'react';
import { Search, Building2, Users, Calendar, TrendingUp, Music, FileDown, Bot, CheckCircle, XCircle } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getSpotifyEmbed } from '../utils/spotify';
import { generateInvestmentMemo } from '../utils/pdfExport';
import { ScoutAssistant } from './ScoutAssistant';
import { Tooltip } from './Tooltip';
import { ScenarioModeler } from './ScenarioModeler';
import { StreamingStability } from './StreamingStability';
import { RightsFragmentation } from './RightsFragmentation';
import { CommissionCalculator } from './CommissionCalculator';
import { RoyaltyAnalyzer } from './RoyaltyAnalyzer';

interface DealAnalysisProps {
  data: CatalogItem[];
}

export function DealAnalysis({ data }: DealAnalysisProps) {
  const [selectedId, setSelectedId] = useState<number>(data.length > 0 ? data[0].id : 0);
  const [growthRate, setGrowthRate] = useState(5);
  const [holdPeriod, setHoldPeriod] = useState(8);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const selectedDeal = data.find((item) => item.id === selectedId);

  const streamingMultiple = 0.0035 * 12 * holdPeriod;
  const projectedIRR = selectedDeal ? (growthRate * holdPeriod * 1.2) : 0;
  const netYield = selectedDeal ? ((selectedDeal.streams * streamingMultiple * selectedDeal.share / 100) / selectedDeal.value) * 100 : 0;
  const riskFreeRate = 4.5;
  const yieldSpread = netYield - riskFreeRate;

  const recommendation = projectedIRR > 15 ? 'RECOMMEND BUY' : projectedIRR < 5 ? 'PASS' : 'INVESTIGATE';
  const recommendationIcon = projectedIRR > 15 ? CheckCircle : projectedIRR < 5 ? XCircle : TrendingUp;
  const recommendationColor = projectedIRR > 15 ? 'text-emerald-600' : projectedIRR < 5 ? 'text-red-600' : 'text-amber-600';

  const handleFindContact = () => {
    if (selectedDeal) {
      const query = encodeURIComponent(`${selectedDeal.target} management contact`);
      window.open(`https://www.google.com/search?q=${query}`, '_blank');
    }
  };

  const handleDownloadMemo = () => {
    if (selectedDeal) {
      generateInvestmentMemo(selectedDeal, { projectedIRR, netYield, recommendation });
    }
  };

  if (!selectedDeal) {
    return (
      <div className="text-center py-12 text-slate-400">
        No deals available for analysis
      </div>
    );
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatStreams = (streams: number) => {
    if (streams >= 1000000000) {
      return `${(streams / 1000000000).toFixed(2)}B`;
    }
    return `${(streams / 1000000).toFixed(0)}M`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'TARGET':
        return 'bg-emerald-500';
      case 'INVESTIGATE':
        return 'bg-amber-500';
      case 'BLOCKED':
        return 'bg-red-500';
      default:
        return 'bg-slate-500';
    }
  };

  const revenueData = [
    { name: 'Year 1', revenue: selectedDeal.value * 0.08 },
    { name: 'Year 2', revenue: selectedDeal.value * 0.085 },
    { name: 'Year 3', revenue: selectedDeal.value * 0.09 },
    { name: 'Year 4', revenue: selectedDeal.value * 0.095 },
    { name: 'Year 5', revenue: selectedDeal.value * 0.1 },
  ];

  const ownershipData = [
    { name: 'Target Share', value: selectedDeal.share },
    { name: 'Other Rights', value: 100 - selectedDeal.share },
  ];

  const COLORS = ['#10b981', '#e5e7eb'];

  const RecommendationIcon = recommendationIcon;

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col md:flex-row gap-3 md:gap-4">
        <div className="flex-1 bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 shadow-xl p-4 md:p-6">
          <label className="block text-sm font-semibold text-slate-400 mb-2">
            Select Deal
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(Number(e.target.value))}
            className="w-full min-h-[44px] px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-white font-medium"
          >
            {data.map((item) => (
              <option key={item.id} value={item.id}>
                {item.song} - {item.artist}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleDownloadMemo}
          className="min-h-[44px] bg-emerald-600 hover:bg-emerald-700 text-white px-4 md:px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
        >
          <FileDown className="w-5 h-5" />
          <span className="hidden sm:inline">Download Investment Memo</span>
          <span className="sm:hidden">Download Memo</span>
        </button>

        <button
          onClick={() => setAssistantOpen(!assistantOpen)}
          className="min-h-[44px] bg-slate-900 hover:bg-slate-800 text-white px-4 md:px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors border border-slate-800"
        >
          <Bot className="w-5 h-5" />
          Scout Assistant
        </button>
      </div>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg border border-slate-800 shadow-xl p-4 md:p-8 text-white">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 md:gap-8 mb-4 md:mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Music className="w-6 h-6 md:w-8 md:h-8 text-emerald-400" />
              <h2 className="text-2xl md:text-4xl font-bold">{selectedDeal.song}</h2>
            </div>
            <p className="text-lg md:text-xl text-slate-300 mb-4">{selectedDeal.artist}</p>
            <div className="flex gap-2">
              <div className={`px-4 py-2 rounded-full ${getStatusColor(selectedDeal.status)} text-white font-semibold text-sm`}>
                {selectedDeal.status}
              </div>
              <div className="px-4 py-2 rounded-full bg-slate-700 text-white font-semibold text-sm">
                {selectedDeal.role}
              </div>
            </div>
          </div>
          <div>
            <iframe
              src={getSpotifyEmbed(selectedDeal.song)}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-lg"
            ></iframe>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm text-slate-400">Valuation</p>
              <Tooltip content="Total acquisition cost for the available writer share" />
            </div>
            <p className="font-mono text-2xl font-bold text-emerald-400">{formatCurrency(selectedDeal.value)}</p>
            <div className="mt-2 pt-2 border-t border-slate-700">
              <p className="text-xs text-slate-500">Spread vs 10Y Treasury</p>
              <p className={`font-mono text-sm font-bold ${
                yieldSpread > 4 ? 'text-emerald-400' : yieldSpread > 2 ? 'text-amber-400' : 'text-red-400'
              }`}>
                +{yieldSpread.toFixed(1)}% {yieldSpread > 4 ? '(Attractive)' : yieldSpread < 2 ? '(Low Premium)' : '(Fair)'}
              </p>
            </div>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <p className="text-sm text-slate-400 mb-1">Total Streams</p>
            <p className="font-mono text-2xl font-bold text-blue-400">{formatStreams(selectedDeal.streams)}</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm text-slate-400">Writer Share</p>
              <Tooltip content="Percentage of songwriter credits available for acquisition" />
            </div>
            <p className="font-mono text-2xl font-bold text-amber-400">{selectedDeal.share}%</p>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm text-slate-400">Projected IRR</p>
              <Tooltip content="Internal Rate of Return based on growth assumptions" />
            </div>
            <p className="font-mono text-2xl font-bold text-emerald-400">{projectedIRR.toFixed(2)}%</p>
          </div>
        </div>
      </div>

      <ScenarioModeler deal={selectedDeal} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <StreamingStability deal={selectedDeal} />
        <RightsFragmentation deal={selectedDeal} />
      </div>

      <CommissionCalculator deal={selectedDeal} />

      <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 shadow-xl p-6">
        <RoyaltyAnalyzer />
      </div>

      <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 shadow-xl p-6">
        <h3 className="text-lg font-bold text-white tracking-tight mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-600" />
          Deal Engine - Dynamic Modeling
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-400">
              Growth Rate: {growthRate}% annually
            </label>
            <input
              type="range"
              min="0"
              max="20"
              step="0.5"
              value={growthRate}
              onChange={(e) => setGrowthRate(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-2">
              <span>0%</span>
              <span>20%</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-400">
              Hold Period: {holdPeriod} years
            </label>
            <input
              type="range"
              min="3"
              max="15"
              step="1"
              value={holdPeriod}
              onChange={(e) => setHoldPeriod(Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-2">
              <span>3 yrs</span>
              <span>15 yrs</span>
            </div>
          </div>
        </div>

        <div className="mt-6 p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-lg border border-slate-700">
          <h4 className="text-sm font-semibold text-slate-400 mb-4">BUY BOX RECOMMENDATION</h4>
          <div className="flex items-center justify-between">
            <div>
              <div className={`flex items-center gap-2 mb-2 ${recommendationColor}`}>
                <RecommendationIcon className="w-6 h-6" />
                <span className="text-2xl font-bold">{recommendation}</span>
              </div>
              <p className="text-sm text-slate-400">
                Net Yield: <span className="font-mono font-semibold">{netYield.toFixed(2)}%</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Based on:</p>
              <p className="text-sm font-mono font-medium text-slate-300">IRR {projectedIRR.toFixed(2)}% | {holdPeriod}yr hold</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 shadow-xl p-6">
          <h3 className="text-lg font-bold text-white tracking-tight mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            Target Seller
          </h3>
          <div className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/20 rounded-lg p-6 border border-emerald-800/50">
            <p className="text-3xl font-bold text-emerald-400 mb-2">{selectedDeal.target}</p>
            <p className="text-sm text-emerald-300 mb-4">{selectedDeal.role}</p>
            <button
              onClick={handleFindContact}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
            >
              <Search className="w-4 h-4" />
              Find Contact
            </button>
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 shadow-xl p-6">
          <h3 className="text-lg font-bold text-white tracking-tight mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            Publishing Details
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-slate-700">
              <span className="text-slate-400">Publisher</span>
              <span className="font-semibold text-white">{selectedDeal.publisher}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-700">
              <span className="text-slate-400">Role</span>
              <span className="font-semibold text-white">{selectedDeal.role}</span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-slate-400 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Reversion
              </span>
              <span className="font-semibold text-white">{selectedDeal.reversion}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 shadow-xl p-6">
          <h3 className="text-lg font-bold text-white tracking-tight mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            5-Year Revenue Projection
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
              <RechartsTooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 shadow-xl p-6">
          <h3 className="text-lg font-bold text-white tracking-tight mb-4">Ownership Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={ownershipData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {ownershipData.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span className="text-sm text-slate-400">Target Share</span>
              </div>
              <span className="font-semibold text-white">{selectedDeal.share}%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                <span className="text-sm text-slate-400">Other Rights</span>
              </div>
              <span className="font-semibold text-white">{100 - selectedDeal.share}%</span>
            </div>
          </div>
        </div>
      </div>

      <ScoutAssistant
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        selectedDeal={selectedDeal}
      />
    </div>
  );
}
