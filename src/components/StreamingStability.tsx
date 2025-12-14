import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp } from 'lucide-react';
import { CatalogItem } from '../data/catalogData';

interface StreamingStabilityProps {
  deal: CatalogItem;
}

export function StreamingStability({ deal }: StreamingStabilityProps) {
  const currentYear = new Date().getFullYear();
  const songTitle = (deal as any).song ?? (deal as any).title ?? 'Unknown';
  const songAge = getSongAge(songTitle);

  const decayData = Array.from({ length: 5 }, (_, i) => {
    const year = currentYear - 4 + i;
    const yearsAgo = 4 - i;

    const assetDecayRate = songAge > 5 ? 0.03 : 0.12;
    const assetStreams = deal.streams / Math.pow(1 + assetDecayRate, yearsAgo);

    const benchmarkStreams = deal.streams / Math.pow(1.25, yearsAgo);

    return {
      year: year.toString(),
      asset: Math.round(assetStreams / 1000000),
      benchmark: Math.round(benchmarkStreams / 1000000),
    };
  });

  const lindyScore = calculateLindyScore(deal, songAge);
  const lindyLabel = getLindyLabel(lindyScore);

  return (
    <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-300 dark:border-slate-800 shadow-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
          Streaming Stability
        </h3>
        <div className="text-right">
          <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Lindy Score</div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-3xl font-bold text-slate-900 dark:text-white">{lindyScore}</span>
            <div className="text-left">
              <div className="text-lg">{lindyLabel.icon}</div>
              <div className={`text-xs font-semibold ${lindyLabel.color}`}>{lindyLabel.text}</div>
            </div>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={decayData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" className="dark:stroke-slate-700" />
          <XAxis
            dataKey="year"
            stroke="#64748b"
            className="dark:stroke-slate-400"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#64748b"
            className="dark:stroke-slate-400"
            style={{ fontSize: '12px' }}
            label={{
              value: 'Streams (M)',
              angle: -90,
              position: 'insideLeft',
              style: { fill: '#64748b', fontSize: '12px' }
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(30, 41, 59, 0.95)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              padding: '12px',
            }}
            formatter={(value: number) => [`${value}M streams`, '']}
          />
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '13px',
              fontWeight: '500'
            }}
          />
          <Line
            type="monotone"
            dataKey="asset"
            stroke="#10b981"
            strokeWidth={3}
            name="Asset Performance"
            dot={{ fill: '#10b981', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="benchmark"
            stroke="#94a3b8"
            strokeWidth={2}
            strokeDasharray="5 5"
            name="Standard Pop Decay"
            dot={{ fill: '#94a3b8', r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-800/50 rounded-lg border border-slate-300 dark:border-slate-700">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Song Age</div>
            <div className="font-mono text-lg font-bold text-slate-900 dark:text-white">{songAge} yrs</div>
          </div>
          <div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">YoY Decline</div>
            <div className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {songAge > 5 ? '3%' : '12%'}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Volatility</div>
            <div className={`font-mono text-lg font-bold ${songAge > 5 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {songAge > 5 ? 'Low' : 'High'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getSongAge(songTitle: string): number {
  const songAges: Record<string, number> = {
    'Blinding Lights': 5,
    'Shape of You': 8,
    'Someone You Loved': 6,
    'Sunflower': 6,
    'Dance Monkey': 5,
    'One Dance': 9,
    'Closer': 9,
    'Believer': 8,
    'Señorita': 5,
    'bad guy': 6,
    'Say You Won\'t Let Go': 8,
    'As It Was': 2,
    'Starboy': 8,
    'Take Me To Church': 11,
    'Do I Wanna Know?': 12,
    'Sweater Weather': 13,
    'Let Her Go': 12,
    'Riptide': 12,
    'Somebody That I Used To Know': 13,
    'Smells Like Teen Spirit': 33,
    'Bohemian Rhapsody': 49,
    'Wonderwall': 29,
    'Mr. Brightside': 21,
    'In The End': 24,
    'Yellow': 24,
    'The Less I Know The Better': 10,
    'Let It Happen': 10,
    'Dreams': 47,
    'Africa': 47,
    'Take on Me': 40,
    'Hotel California': 48,
    'Seven Nation Army': 22,
    'Pumped Up Kicks': 14,
    'Tongue Tied': 14,
    'Walking On A Dream': 17,
    'Electric Feel': 17,
    'Midnight City': 14,
    '1901': 16,
    'What You Know': 15,
    'Intro': 15,
    'Skinny Love': 17,
    'Royals': 12,
    'Redbone': 8,
    'Feel It Still': 8,
    'Texas Sun': 6,
    'Pretty Girl': 8,
    'Show Me How': 6,
    'Best Friend': 7,
    'Chandelier': 11,
    'Diamonds': 12,
  };

  return songAges[songTitle] || 5;
}

function calculateLindyScore(deal: CatalogItem, songAge: number): number {
  if (songAge > 10 && deal.streams > 1000000000) return 95;
  if (songAge > 5 && deal.streams > 1500000000) return 90;
  if (songAge > 5 && deal.streams > 800000000) return 85;
  if (songAge > 3 && deal.streams > 1000000000) return 70;
  if (songAge > 3) return 55;
  if (songAge < 3 && deal.streams > 2000000000) return 45;
  return 40;
}

function getLindyLabel(score: number): { icon: string; text: string; color: string } {
  if (score >= 90) return { icon: '💎', text: 'Legend Status', color: 'text-emerald-600 dark:text-emerald-400' };
  if (score >= 80) return { icon: '🏆', text: 'Proven Asset', color: 'text-blue-600 dark:text-blue-400' };
  if (score >= 60) return { icon: '✓', text: 'Stable', color: 'text-slate-600 dark:text-slate-400' };
  if (score >= 45) return { icon: '⚡', text: 'Growing', color: 'text-amber-600 dark:text-amber-400' };
  return { icon: '⚠️', text: 'High Volatility', color: 'text-red-600 dark:text-red-400' };
}
