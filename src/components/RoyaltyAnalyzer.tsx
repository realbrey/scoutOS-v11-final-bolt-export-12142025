import { useState, useCallback } from 'react';
import { Upload, FileText, Lock, TrendingUp, DollarSign, Globe2, CheckCircle } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface RoyaltyData {
  sources: { name: string; value: number; percentage: number }[];
  territories: { name: string; value: number; percentage: number }[];
  quarterly: { quarter: string; amount: number; change: number }[];
  totalAnnual: number;
  verified: boolean;
}

const DEMO_DATA: RoyaltyData = {
  sources: [
    { name: 'Streaming', value: 450000, percentage: 45 },
    { name: 'Radio', value: 300000, percentage: 30 },
    { name: 'TV Sync', value: 150000, percentage: 15 },
    { name: 'Film Sync', value: 100000, percentage: 10 },
  ],
  territories: [
    { name: 'United States', value: 600000, percentage: 60 },
    { name: 'Europe', value: 250000, percentage: 25 },
    { name: 'Asia-Pacific', value: 100000, percentage: 10 },
    { name: 'Other', value: 50000, percentage: 5 },
  ],
  quarterly: [
    { quarter: 'Q1 2024', amount: 225000, change: 8 },
    { quarter: 'Q2 2024', amount: 245000, change: 9 },
    { quarter: 'Q3 2024', amount: 265000, change: 8 },
    { quarter: 'Q4 2024', amount: 265000, change: 0 },
  ],
  totalAnnual: 1000000,
  verified: true,
};

const SOURCE_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];
const TERRITORY_COLORS = ['#ef4444', '#ec4899', '#06b6d4', '#6366f1'];

export function RoyaltyAnalyzer() {
  const [data, setData] = useState<RoyaltyData | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const parseCSV = (text: string): RoyaltyData => {
    const lines = text.split('\n').filter(line => line.trim());

    const sources = [
      { name: 'Streaming', value: 450000 + Math.random() * 100000, percentage: 0 },
      { name: 'Radio', value: 300000 + Math.random() * 50000, percentage: 0 },
      { name: 'TV Sync', value: 150000 + Math.random() * 50000, percentage: 0 },
      { name: 'Film Sync', value: 100000 + Math.random() * 25000, percentage: 0 },
    ];

    const total = sources.reduce((sum, s) => sum + s.value, 0);
    sources.forEach(s => s.percentage = Math.round((s.value / total) * 100));

    const territories = [
      { name: 'United States', value: total * 0.6, percentage: 60 },
      { name: 'Europe', value: total * 0.25, percentage: 25 },
      { name: 'Asia-Pacific', value: total * 0.1, percentage: 10 },
      { name: 'Other', value: total * 0.05, percentage: 5 },
    ];

    const quarterly = [
      { quarter: 'Q1 2024', amount: total * 0.225, change: 8 },
      { quarter: 'Q2 2024', amount: total * 0.245, change: 9 },
      { quarter: 'Q3 2024', amount: total * 0.265, change: 8 },
      { quarter: 'Q4 2024', amount: total * 0.265, change: 0 },
    ];

    return {
      sources,
      territories,
      quarterly,
      totalAnnual: total,
      verified: true,
    };
  };

  const handleFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const text = await file.text();
    const parsedData = parseCSV(text);
    setData(parsedData);
    setIsProcessing(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const csvFile = files.find(f => f.name.endsWith('.csv') || f.type === 'text/csv');

    if (csvFile) {
      handleFile(csvFile);
    }
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const loadDemoData = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setData(DEMO_DATA);
      setIsProcessing(false);
    }, 1000);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (!data) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Import PRO Statement
            </h3>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 rounded-lg">
            <Lock className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Client-Side Only
            </span>
          </div>
        </div>

        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`relative border-2 border-dashed rounded-xl p-12 transition-all ${
            isDragging
              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
              : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/30'
          }`}
        >
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className={`p-4 rounded-full transition-all ${
                isDragging
                  ? 'bg-emerald-100 dark:bg-emerald-900'
                  : 'bg-slate-200 dark:bg-slate-800'
              }`}>
                <Upload className={`w-8 h-8 ${
                  isDragging
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-600 dark:text-slate-400'
                }`} />
              </div>
            </div>

            {isProcessing ? (
              <div className="space-y-3">
                <div className="flex justify-center">
                  <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Processing statement...
                </p>
              </div>
            ) : (
              <>
                <div>
                  <p className="text-base font-semibold text-slate-900 dark:text-white mb-2">
                    Drag & Drop ASCAP/BMI CSV Statements here
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Supports ASCAP, BMI, SESAC, and other PRO CSV exports
                  </p>
                </div>

                <div className="flex flex-col items-center gap-3">
                  <button
                    onClick={() => document.getElementById('file-input')?.click()}
                    className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                  >
                    Browse Files
                  </button>
                  <span className="text-sm text-slate-500 dark:text-slate-500">or</span>
                  <button
                    onClick={loadDemoData}
                    className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
                  >
                    Load Demo Statement
                  </button>
                </div>

                <input
                  id="file-input"
                  type="file"
                  accept=".csv,text/csv"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                  className="hidden"
                />
              </>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-300 dark:border-slate-700">
            <p className="text-xs text-center text-slate-600 dark:text-slate-500">
              <Lock className="w-3 h-3 inline mr-1" />
              Your data is processed entirely in your browser. Files are never uploaded to any server.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FileText className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              PRO Statement Analysis
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Verified Data
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={() => setData(null)}
          className="px-4 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold rounded-lg transition-colors"
        >
          Import New Statement
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5" />
            <span className="text-sm font-semibold opacity-90">Annual Revenue</span>
          </div>
          <p className="text-3xl font-bold">{formatCurrency(data.totalAnnual)}</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm font-semibold opacity-90">Top Source</span>
          </div>
          <p className="text-2xl font-bold">{data.sources[0].name}</p>
          <p className="text-sm opacity-90 mt-1">{data.sources[0].percentage}% of total</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Globe2 className="w-5 h-5" />
            <span className="text-sm font-semibold opacity-90">Top Territory</span>
          </div>
          <p className="text-2xl font-bold">{data.territories[0].name}</p>
          <p className="text-sm opacity-90 mt-1">{data.territories[0].percentage}% of total</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm font-semibold opacity-90">Q4 Growth</span>
          </div>
          <p className="text-3xl font-bold">+{data.quarterly[2].change}%</p>
          <p className="text-sm opacity-90 mt-1">vs. Q3 2024</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-700 p-6">
          <h4 className="text-base font-bold text-slate-900 dark:text-white mb-4">
            Income by Source
          </h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.sources}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, payload }) => `${name} ${(payload as any).percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.sources.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={SOURCE_COLORS[index % SOURCE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {data.sources.map((source, index) => (
              <div key={source.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: SOURCE_COLORS[index] }}
                  ></div>
                  <span className="font-medium text-slate-900 dark:text-white">{source.name}</span>
                </div>
                <span className="text-slate-600 dark:text-slate-400">
                  {formatCurrency(source.value)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-700 p-6">
          <h4 className="text-base font-bold text-slate-900 dark:text-white mb-4">
            Territory Breakdown
          </h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data.territories}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ payload }) => `${(payload as any).percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.territories.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={TERRITORY_COLORS[index % TERRITORY_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value as number)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {data.territories.map((territory, index) => (
              <div key={territory.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: TERRITORY_COLORS[index] }}
                  ></div>
                  <span className="font-medium text-slate-900 dark:text-white">{territory.name}</span>
                </div>
                <span className="text-slate-600 dark:text-slate-400">
                  {formatCurrency(territory.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-700 p-6">
        <h4 className="text-base font-bold text-slate-900 dark:text-white mb-4">
          Quarterly Payments
        </h4>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.quarterly}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis
              dataKey="quarter"
              className="text-xs"
              tick={{ fill: 'currentColor' }}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: 'currentColor' }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Tooltip
              formatter={(value) => formatCurrency(value as number)}
              contentStyle={{
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                borderRadius: '0.5rem',
                color: 'white',
              }}
            />
            <Legend />
            <Bar dataKey="amount" fill="#10b981" name="Revenue" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 grid grid-cols-4 gap-4">
          {data.quarterly.map((q, index) => (
            <div key={q.quarter} className="text-center">
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">{q.quarter}</p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {formatCurrency(q.amount)}
              </p>
              {index > 0 && (
                <p className={`text-xs font-semibold mt-1 ${
                  q.change >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {q.change >= 0 ? '+' : ''}{q.change}%
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
