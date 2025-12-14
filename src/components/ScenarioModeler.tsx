import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from 'recharts';
import { Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';

interface ScenarioModelerProps {
  deal: CatalogItem;
}

export function ScenarioModeler({ deal }: ScenarioModelerProps) {
  const [inflationAdjusted, setInflationAdjusted] = useState(false);
  const [recoupmentYears, setRecoupmentYears] = useState(5);

  const INFLATION_RATE = 0.03;
  const dealValue = (deal as any).value ?? (deal as any).valuation ?? 0;
  const ANNUAL_BASE_REVENUE = dealValue * 0.08;

  const generateScenarioData = () => {
    const years = 10;
    const data: { year: number; bullCumulative: number; baseCumulative: number; bearCumulative: number }[] = [];

    for (let year = 0; year <= years; year++) {
      let bullRevenue = ANNUAL_BASE_REVENUE * Math.pow(1.05, year);
      let baseRevenue = ANNUAL_BASE_REVENUE * Math.pow(0.97, year);
      let bearRevenue = ANNUAL_BASE_REVENUE * Math.pow(0.90, year);

      if (inflationAdjusted) {
        const inflationFactor = Math.pow(1 + INFLATION_RATE, year);
        bullRevenue = bullRevenue / inflationFactor;
        baseRevenue = baseRevenue / inflationFactor;
        bearRevenue = bearRevenue / inflationFactor;
      }

      const bullCumulative: number = year === 0 ? -dealValue : (data[year - 1]?.bullCumulative || 0) + bullRevenue;
      const baseCumulative: number = year === 0 ? -dealValue : (data[year - 1]?.baseCumulative || 0) + baseRevenue;
      const bearCumulative: number = year === 0 ? -dealValue : (data[year - 1]?.bearCumulative || 0) + bearRevenue;

      data.push({
        year,
        bullCumulative,
        baseCumulative,
        bearCumulative,
      });
    }

    return data;
  };

  const scenarioData = generateScenarioData();

  const findBreakEvenYear = (scenario: 'bull' | 'base' | 'bear') => {
    const key = `${scenario}Cumulative` as keyof typeof scenarioData[0];
    for (let i = 1; i < scenarioData.length; i++) {
      if ((scenarioData[i][key] as number) > 0) {
        return i;
      }
    }
    return null;
  };

  const baseBreakEven = findBreakEvenYear('base');

  const formatCurrency = (value: number) => {
    const absValue = Math.abs(value);
    if (absValue >= 1000000) {
      return `${value < 0 ? '-' : ''}$${(absValue / 1000000).toFixed(1)}M`;
    }
    return `${value < 0 ? '-' : ''}$${(absValue / 1000).toFixed(0)}K`;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-lg backdrop-blur-md">
          <p className="text-white font-semibold mb-2">Year {label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg font-bold text-white tracking-tight">Cash Flow Projection - Scenario Modeler</h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        <div className="lg:col-span-3">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={scenarioData} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="year"
                  stroke="#94a3b8"
                  tick={{ fontSize: 12 }}
                  label={{ value: 'Years', position: 'insideBottom', offset: -5, fontSize: 12 }}
                />
                <YAxis
                  stroke="#94a3b8"
                  tick={{ fontSize: 12 }}
                  tickFormatter={formatCurrency}
                  label={{ value: 'Cumulative Cash', angle: -90, position: 'insideLeft', fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}
                  iconType="line"
                />
                {baseBreakEven && (
                  <ReferenceLine
                    x={baseBreakEven}
                    stroke="#f59e0b"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    label={{
                      value: `Break Even (Yr ${baseBreakEven})`,
                      position: 'top',
                      fill: '#f59e0b',
                      fontSize: 11,
                      fontWeight: 'bold',
                    }}
                  />
                )}
                <ReferenceLine y={0} stroke="#94a3b8" strokeWidth={1.5} />
                <Line
                  type="monotone"
                  dataKey="bullCumulative"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                  name="Bull Case (+5%)"
                />
                <Line
                  type="monotone"
                  dataKey="baseCumulative"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                  name="Base Case (-3%)"
                />
                <Line
                  type="monotone"
                  dataKey="bearCumulative"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                  name="Bear Case (-10%)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Controls
            </h4>

            <div className="space-y-4">
              <div>
                <label className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-white">Inflation Adjustment</span>
                  <button
                    onClick={() => setInflationAdjusted(!inflationAdjusted)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      inflationAdjusted ? 'bg-emerald-600' : 'bg-slate-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        inflationAdjusted ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </label>
                <p className="text-xs text-slate-400">
                  {inflationAdjusted ? '3% annual inflation applied' : 'Nominal dollars'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Recoupment Period: {recoupmentYears} yrs
                </label>
                <input
                  type="range"
                  min="3"
                  max="10"
                  step="1"
                  value={recoupmentYears}
                  onChange={(e) => setRecoupmentYears(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>3 yrs</span>
                  <span>10 yrs</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-emerald-400 mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Break Even Analysis
            </h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Bull Case:</span>
                <span className="text-sm font-bold text-emerald-400">
                  Yr {findBreakEvenYear('bull') || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Base Case:</span>
                <span className="text-sm font-bold text-blue-400">
                  Yr {findBreakEvenYear('base') || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Bear Case:</span>
                <span className="text-sm font-bold text-red-400">
                  Yr {findBreakEvenYear('bear') || 'N/A'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
            <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
              <TrendingDown className="w-4 h-4" />
              Year 10 Value
            </h4>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Bull:</span>
                <span className="text-xs font-bold text-emerald-400">
                  {formatCurrency(scenarioData[10].bullCumulative)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Base:</span>
                <span className="text-xs font-bold text-blue-400">
                  {formatCurrency(scenarioData[10].baseCumulative)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Bear:</span>
                <span className="text-xs font-bold text-red-400">
                  {formatCurrency(scenarioData[10].bearCumulative)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
        <p className="text-xs text-slate-400 leading-relaxed">
          <span className="font-semibold text-white">Model Assumptions:</span> Bull case applies +5% YoY growth, Base case applies -3% decay, Bear case applies -10% decay.
          Initial investment of {formatCurrency(dealValue)} is deducted at Year 0. Annual base revenue estimated at {formatCurrency(ANNUAL_BASE_REVENUE)} (8% of catalog value).
          {inflationAdjusted && ' All values adjusted for 3% annual inflation.'}
        </p>
      </div>
    </div>
  );
}
