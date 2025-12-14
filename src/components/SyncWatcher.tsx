import { Tv, Radio, ChevronDown, ChevronUp } from 'lucide-react';
import { useEffect, useState } from 'react';

interface SyncDetection {
  id: number;
  show: string;
  song: string;
  artist: string;
  impact: 'High' | 'Medium' | 'Viral';
  platform: string;
}

const syncDetections: SyncDetection[] = [
  { id: 1, show: 'Saltburn', song: 'Murder on the Dancefloor', artist: 'Sophie Ellis-Bextor', impact: 'Viral', platform: 'Movie' },
  { id: 2, show: 'Stranger Things S4', song: 'Running Up That Hill', artist: 'Kate Bush', impact: 'Viral', platform: 'Netflix' },
  { id: 3, show: 'The Bear', song: 'New Noise', artist: 'Refused', impact: 'High', platform: 'Hulu' },
  { id: 4, show: 'Ted Lasso S3', song: 'Rainbow Connection', artist: 'Kermit', impact: 'Medium', platform: 'Apple TV+' },
  { id: 5, show: 'Wednesday', song: 'Goo Goo Muck', artist: 'The Cramps', impact: 'High', platform: 'Netflix' },
  { id: 6, show: 'Succession S4', song: 'Honesty', artist: 'Billy Joel', impact: 'Medium', platform: 'HBO' },
];

export function SyncWatcher() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    // Start collapsed on mobile/tablet screens
    return typeof window !== 'undefined' && window.innerWidth < 1024;
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % syncDetections.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Viral':
        return 'text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30 border-orange-300 dark:border-orange-800';
      case 'High':
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30 border-emerald-300 dark:border-emerald-800';
      case 'Medium':
        return 'text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 border-blue-300 dark:border-blue-800';
      default:
        return 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700';
    }
  };

  const currentDetection = syncDetections[currentIndex];

  return (
    <div className="bg-white/90 dark:bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-300 dark:border-slate-800 shadow-xl overflow-hidden mb-6">
      <div className="bg-gradient-to-r from-red-500 to-orange-500 dark:from-red-600 dark:to-orange-600 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tv className="w-5 h-5 text-white animate-pulse" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wide">
              Trend Detector
            </h3>
          </div>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-white hover:text-white/80 transition-colors"
            aria-label={isCollapsed ? 'Expand' : 'Collapse'}
          >
            {isCollapsed ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronUp className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <>
          <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto">
            {syncDetections.map((detection, index) => (
              <div
                key={detection.id}
                className={`p-4 rounded-lg border transition-all duration-500 ${
                  index === currentIndex
                    ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700 shadow-lg scale-[1.02]'
                    : 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-700 opacity-60'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <Radio className={`w-5 h-5 ${index === currentIndex ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-600'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                          {detection.show}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{detection.platform}</p>
                      </div>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${getImpactColor(
                          detection.impact
                        )}`}
                      >
                        {detection.impact}
                      </span>
                    </div>
                    <div className="bg-white dark:bg-slate-900/50 rounded-md p-2 border border-slate-200 dark:border-slate-700">
                      <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        "{detection.song}"
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {detection.artist}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-100 dark:bg-slate-800/50 px-4 py-2 border-t border-slate-300 dark:border-slate-700">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-400">
                {syncDetections.length} detections today
              </span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <span className="text-slate-600 dark:text-slate-400 font-medium">Live</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
