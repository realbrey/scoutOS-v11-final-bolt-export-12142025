import { useState } from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';

interface CommissionCalculatorProps {
  deal: CatalogItem;
}

export function CommissionCalculator({ deal }: CommissionCalculatorProps) {
  const [brokerFee, setBrokerFee] = useState(10);

  const dealValue = (deal as any).value ?? (deal as any).valuation ?? 0;
  const totalCommission = (dealValue * brokerFee) / 100;
  const netToSeller = dealValue - totalCommission;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-300 dark:border-slate-800 shadow-xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <DollarSign className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
        <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
          Commission Engine
        </h3>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-3 text-slate-700 dark:text-slate-400">
          Broker Fee: <span className="text-emerald-600 dark:text-emerald-400">{brokerFee}%</span>
        </label>
        <input
          type="range"
          min="0"
          max="20"
          step="0.5"
          value={brokerFee}
          onChange={(e) => setBrokerFee(Number(e.target.value))}
          className="w-full h-3 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
        />
        <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mt-2">
          <span>0%</span>
          <span>5%</span>
          <span>10%</span>
          <span>15%</span>
          <span>20%</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/20 rounded-lg p-5 border border-emerald-300 dark:border-emerald-800/50 shadow-inner">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
              Total Commission
            </p>
          </div>
          <p className="font-mono text-4xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(totalCommission)}
          </p>
          <p className="text-xs text-emerald-700 dark:text-emerald-500 mt-1">
            {brokerFee}% of {formatCurrency(dealValue)}
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-5 border border-slate-300 dark:border-slate-700">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-400 mb-2 uppercase tracking-wide">
            Net to Seller
          </p>
          <p className="font-mono text-3xl font-bold text-slate-900 dark:text-white">
            {formatCurrency(netToSeller)}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            After {brokerFee}% broker fee
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-300 dark:border-slate-700">
          <div className="text-center">
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Deal Size</p>
            <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">
              {formatCurrency(dealValue)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Your Take</p>
            <p className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
              {dealValue > 0 ? ((totalCommission / dealValue) * 100).toFixed(1) : '0.0'}%
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800/30">
        <div className="flex items-start gap-2">
          <DollarSign className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-slate-700 dark:text-slate-300">
            <span className="font-semibold">Industry standard:</span> 8-12% for catalog acquisitions.
            Premium deals (legends, exclusive): 5-8%. Competitive markets: 12-15%.
          </div>
        </div>
      </div>
    </div>
  );
}
