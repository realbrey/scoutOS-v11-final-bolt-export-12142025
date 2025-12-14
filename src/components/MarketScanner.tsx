import { CatalogItem } from '../data/catalogData';
import { usePipelineData } from '../hooks/usePipelineData';
import { useToast } from '../context/ToastContext';
import { ArrowRightCircle, TrendingUp, Flame, AlertCircle } from 'lucide-react';

interface MarketScannerProps {
  data: CatalogItem[];
}

export function MarketScanner({ data }: MarketScannerProps) {
  const { addToPipeline } = usePipelineData();
  const { addToast } = useToast();

  const handleAddToPipeline = async (item: CatalogItem) => {
    const result = await addToPipeline(item.id, 'lead', 'Lead');
    if (result.success) {
      addToast(`"${item.song}" added to pipeline`, 'success', 3000);
    } else {
      addToast(
        result.error === 'Item already in pipeline'
          ? `"${item.song}" is already in the pipeline`
          : 'Failed to add to pipeline',
        'error',
        3000
      );
    }
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'TARGET':
        return 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.4)]';
      case 'INVESTIGATE':
        return 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
      case 'BLOCKED':
        return 'bg-red-500/20 text-red-400 border border-red-500/30';
      default:
        return 'bg-slate-700/50 text-slate-300 border border-slate-600';
    }
  };

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const formatStreams = (streams: number) => {
    if (streams >= 1000000000) {
      return `${(streams / 1000000000).toFixed(1)}B`;
    }
    return `${(streams / 1000000).toFixed(0)}M`;
  };

  const getVelocity = (song: string): { value: number; isViral: boolean } => {
    const viralSongs: Record<string, number> = {
      'Murder on the Dancefloor': 450,
      'Running Up That Hill': 125,
    };

    if (viralSongs[song]) {
      return { value: viralSongs[song], isViral: true };
    }

    const baseGrowth = -2 + Math.random() * 7;
    return { value: baseGrowth, isViral: false };
  };

  const formatVelocity = (velocity: { value: number; isViral: boolean }) => {
    const sign = velocity.value >= 0 ? '+' : '';
    const color = velocity.value > 20
      ? 'text-emerald-600 dark:text-emerald-400 font-bold'
      : velocity.value < 0
      ? 'text-red-500 dark:text-red-400'
      : 'text-slate-600 dark:text-slate-400';

    return (
      <span className={`${color} flex items-center gap-1`}>
        {sign}{velocity.value.toFixed(1)}%
        {velocity.isViral && <Flame className="w-4 h-4 text-orange-500" />}
      </span>
    );
  };

  return (
    <div>
      <div className="md:hidden space-y-3 p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
        {data.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            No deals match the current filters
          </div>
        ) : (
          data.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-800 rounded-lg p-4 shadow-sm"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-base mb-1 tracking-tight">{item.song}</h3>
                  <p className="text-sm text-slate-400">{item.artist}</p>
                </div>
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    item.status
                  )}`}
                >
                  {item.status}
                </span>
              </div>

              <div className="space-y-2 mb-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Target:</span>
                  <span className="font-medium text-white">{item.target}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Role:</span>
                  <span className="font-medium text-white">{item.role}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Streams:</span>
                  <span className="font-medium text-white">{formatStreams(item.streams)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Valuation:</span>
                  <span className="font-semibold text-white">{formatCurrency(item.value)}</span>
                </div>
              </div>

              <button
                onClick={() => handleAddToPipeline(item)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition-colors"
              >
                <ArrowRightCircle className="w-4 h-4" />
                Add to Pipeline
              </button>
            </div>
          ))
        )}
      </div>

      <div className="hidden md:block overflow-x-auto overflow-y-auto max-h-[calc(100vh-400px)]">
        <table className="w-full">
        <thead className="sticky top-0 z-10">
          <tr className="bg-slate-100 dark:bg-slate-800 backdrop-blur-sm border-b border-slate-300 dark:border-slate-700">
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Song
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Artist
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Target Seller
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Role
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Streams
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Velocity (7d)
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Valuation
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Status
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-tight bg-slate-100 dark:bg-slate-800">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {data.map((item, index) => {
            const velocity = getVelocity(item.song);
            return (
            <tr
              key={item.id}
              className={`${
                index % 2 === 0
                  ? 'bg-white dark:bg-slate-900'
                  : 'bg-slate-50 dark:bg-slate-800/50'
              } hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors`}
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="font-semibold text-emerald-600 dark:text-emerald-400 tracking-tight">{item.song}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-slate-900 dark:text-slate-100">
                {item.artist}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="font-medium text-slate-900 dark:text-slate-100">{item.target}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-200 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600">
                  {item.role}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-slate-900 dark:text-slate-100 font-medium">
                {formatStreams(item.streams)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap font-mono font-semibold">
                {formatVelocity(velocity)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900 dark:text-slate-100">
                {formatCurrency(item.value)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                    item.status
                  )}`}
                >
                  {item.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <button
                  onClick={() => handleAddToPipeline(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded transition-colors"
                  title="Move to Pipeline"
                >
                  <ArrowRightCircle className="w-3.5 h-3.5" />
                  Pipeline
                </button>
              </td>
            </tr>
          )})}
        </tbody>
      </table>
        {data.length === 0 && (
          <div className="text-center py-12 text-slate-400 dark:text-slate-500">
            No deals match the current filters
          </div>
        )}
      </div>

      {data.length > 0 && (
        <div className="mt-6 p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900/80 dark:to-slate-800/50 border-t border-slate-300 dark:border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Undervalued Opportunities (Arbitrage)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-md rounded-lg border border-emerald-300 dark:border-emerald-800/50 p-5 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide mb-1">
                    Yield Anomaly
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">Midnight City</h4>
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">14.2%</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Yield</div>
                </div>
              </div>
              <div className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                Sector avg: <span className="font-semibold">8.0%</span>
              </div>
              <div className="flex items-start gap-2 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800/30">
                <AlertCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Mis-priced due to recent label switch
                </p>
              </div>
            </div>

            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-md rounded-lg border border-blue-300 dark:border-blue-800/50 p-5 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-1">
                    Reversion Event
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">Electric Feel</h4>
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-bold text-blue-600 dark:text-blue-400">12</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Months</div>
                </div>
              </div>
              <div className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                Rights revert: <span className="font-semibold">2028</span>
              </div>
              <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800/30">
                <AlertCircle className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  High leverage for renegotiation
                </p>
              </div>
            </div>

            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-md rounded-lg border border-purple-300 dark:border-purple-800/50 p-5 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wide mb-1">
                    Remix Value
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 dark:text-white">Shape of You</h4>
                </div>
                <div className="text-right">
                  <div className="font-mono text-2xl font-bold text-purple-600 dark:text-purple-400">3.5x</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Multiple</div>
                </div>
              </div>
              <div className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                Major Lazer Remix streams
              </div>
              <div className="flex items-start gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800/30">
                <AlertCircle className="w-4 h-4 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  Hidden royalty stream ignored by seller
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
