import { ShieldAlert, CheckCircle } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';

interface RightsFragmentationProps {
  deal: CatalogItem;
}

export function RightsFragmentation({ deal }: RightsFragmentationProps) {
  const targetShare = (deal as any).share ?? 100;
  const publisherName = (deal as any).publisher ?? '';
  const majorLabelRetained = calculateMajorLabelShare({ ...deal, publisher: publisherName, share: targetShare } as CatalogItem);
  const otherWriters = 100 - targetShare - majorLabelRetained;

  const hasControl = majorLabelRetained <= 50;
  const isPassiveOnly = majorLabelRetained > 50;

  return (
    <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-300 dark:border-slate-800 shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
          Rights Fragmentation
        </h3>
        {isPassiveOnly && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-800 rounded-lg">
            <ShieldAlert className="w-4 h-4 text-red-600 dark:text-red-400" />
            <span className="text-xs font-bold text-red-700 dark:text-red-400">Passive Interest Only</span>
          </div>
        )}
        {hasControl && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-300 dark:border-emerald-800 rounded-lg">
            <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Control Rights</span>
          </div>
        )}
      </div>

      <div className="mb-6">
        <div className="h-16 flex rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700 shadow-inner">
          <div
            className="bg-emerald-500 flex items-center justify-center transition-all hover:opacity-90"
            style={{ width: `${targetShare}%` }}
          >
            <span className="text-white font-bold text-sm px-2">{targetShare}%</span>
          </div>
          {majorLabelRetained > 0 && (
            <div
              className="bg-red-500 flex items-center justify-center transition-all hover:opacity-90"
              style={{ width: `${majorLabelRetained}%` }}
            >
              <span className="text-white font-bold text-sm px-2">{majorLabelRetained}%</span>
            </div>
          )}
          {otherWriters > 0 && (
            <div
              className="bg-slate-400 dark:bg-slate-600 flex items-center justify-center transition-all hover:opacity-90"
              style={{ width: `${otherWriters}%` }}
            >
              <span className="text-white font-bold text-sm px-2">{otherWriters}%</span>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800/50">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-500 rounded"></div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">Target Share</span>
          </div>
          <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">{targetShare}%</span>
        </div>

        {majorLabelRetained > 0 && (
          <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800/50">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">Major Label Retained</span>
            </div>
            <span className="font-mono text-lg font-bold text-red-600 dark:text-red-400">{majorLabelRetained}%</span>
          </div>
        )}

        {otherWriters > 0 && (
          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-slate-400 dark:bg-slate-600 rounded"></div>
              <span className="text-sm font-semibold text-slate-900 dark:text-white">Other Writers</span>
            </div>
            <span className="font-mono text-lg font-bold text-slate-600 dark:text-slate-400">{otherWriters}%</span>
          </div>
        )}
      </div>

      <div className="mt-6 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg border border-slate-300 dark:border-slate-700">
        <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-2 uppercase tracking-wide">Rights Analysis</h4>
        {isPassiveOnly ? (
          <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p>⚠️ <strong>No sync licensing control</strong> - Major label holds majority</p>
            <p>💰 Revenue collection only (no creative decisions)</p>
            <p>📊 Investment profile: Passive income stream</p>
          </div>
        ) : (
          <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p>✓ <strong>Active control rights</strong> - Can approve sync licenses</p>
            <p>🎯 Negotiation leverage on placements</p>
            <p>📊 Investment profile: Strategic asset with upside</p>
          </div>
        )}
      </div>
    </div>
  );
}

function calculateMajorLabelShare(deal: CatalogItem): number {
  const majorLabels = ['Sony/ATV', 'Universal', 'Warner Chappell', 'Columbia', 'EMI', 'Disney Music', 'Primary Wave'];

  if (majorLabels.includes(deal.publisher)) {
    if (deal.share === 100) return 0;
    if (deal.share >= 50) return 100 - deal.share;
    if (deal.share >= 33) return 50;
    if (deal.share >= 25) return 60;
    return 70;
  }

  return 0;
}
