import { Fragment, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Music, Users, AlertTriangle, TrendingUp, Building2, Calendar, Tag, Sparkles, CheckCircle2, Info, Loader2 } from 'lucide-react';

interface AssetAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    song: string;
    artist: string;
    valuation: number;
    streams: number;
    producers: { name: string; confidence: string }[];
    coWriters: { name: string; confidence: string }[];
    label: string;
    releaseYear: number;
    genres: string[];
    riskFlags: { type: string; message: string }[];
    opportunities: { type: string; message: string }[];
    imageUrl?: string | null;
    spotifyId?: string;
    isrc?: string | null;
  };
  onSave?: (data: any) => Promise<void>;
}

export function AssetAnalysisModal({ isOpen, onClose, data, onSave }: AssetAnalysisModalProps) {
  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const formatStreams = (streams: number) => {
    if (streams >= 1000000000) {
      return `${(streams / 1000000000).toFixed(2)}B`;
    }
    return `${(streams / 1000000).toFixed(0)}M`;
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence.toLowerCase()) {
      case 'high':
        return 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-700';
      case 'medium':
        return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-700';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400 border-slate-300 dark:border-slate-700';
    }
  };

  const [isSaving, setIsSaving] = useState(false);
  const totalRightsHolders = data.producers.length + data.coWriters.length;

  const handleAddToPipeline = async () => {
    if (!onSave) {
      onClose();
      return;
    }

    setIsSaving(true);
    try {
      await onSave(data);
      onClose();
    } catch (error) {
      console.error('Failed to save asset:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-[60]" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm pointer-events-auto" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto overscroll-contain" style={{ overscrollBehavior: 'contain' }}>
          <div className="flex min-h-full items-center justify-center p-2 md:p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-4xl max-h-[85vh] md:max-h-[90vh] transform overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-2xl transition-all flex flex-col">
                <div className="relative bg-gradient-to-r from-emerald-600 to-emerald-500 dark:from-emerald-700 dark:to-emerald-600 px-4 py-4 md:px-6 md:py-6 sticky top-0 z-10 flex-shrink-0">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="p-1.5 md:p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                        <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div>
                        <Dialog.Title className="text-lg md:text-xl font-bold text-white">
                          AI Asset Analysis Complete
                        </Dialog.Title>
                        <p className="text-xs md:text-sm text-white/80 mt-1">
                          Deep rights discovery & valuation report
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={onClose}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0 touch-manipulation"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                <div className="p-4 md:p-6 overflow-y-auto overscroll-contain flex-1" style={{ overscrollBehavior: 'contain' }}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-200 dark:border-slate-700">
                      <div className="flex items-center gap-2 mb-4">
                        <Music className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Asset Information</h3>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Song Title</label>
                          <p className="text-lg font-bold text-slate-900 dark:text-white mt-1">{data.song}</p>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Artist</label>
                          <p className="text-base font-medium text-slate-700 dark:text-slate-300 mt-1">{data.artist}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div>
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-1">
                              <Building2 className="w-3 h-3" />
                              Label
                            </label>
                            <p className="text-sm font-medium text-slate-900 dark:text-white mt-1">{data.label}</p>
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Release
                            </label>
                            <p className="text-sm font-medium text-slate-900 dark:text-white mt-1">{data.releaseYear}</p>
                          </div>
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-1 mb-2">
                            <Tag className="w-3 h-3" />
                            Genres
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {data.genres.map((genre, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-md"
                              >
                                {genre}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 rounded-xl p-5 border border-emerald-200 dark:border-emerald-800">
                      <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Valuation & Performance</h3>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">AI Estimated Value</label>
                          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                            {formatCurrency(data.valuation)}
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                            Based on streaming velocity, catalog comp, and rights structure
                          </p>
                        </div>
                        <div className="pt-3 border-t border-emerald-200 dark:border-emerald-800">
                          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Total Streams</label>
                          <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                            {formatStreams(data.streams)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 via-slate-50 to-emerald-50 dark:from-blue-900/20 dark:via-slate-800/50 dark:to-emerald-900/20 rounded-xl p-6 border-2 border-blue-200 dark:border-blue-800/50 mb-6">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg">
                        <Sparkles className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">AI Rights Discovery</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">Detected collaborators and ownership structure</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                      <div className="bg-white dark:bg-slate-900/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2 mb-3">
                          <Users className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wide">
                            Producers
                          </h4>
                        </div>
                        <div className="space-y-2">
                          {data.producers.map((producer, idx) => (
                            <div key={idx} className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                {producer.name}
                              </span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${getConfidenceColor(producer.confidence)}`}>
                                {producer.confidence}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white dark:bg-slate-900/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700">
                        <div className="flex items-center gap-2 mb-3">
                          <Users className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wide">
                            Co-Writers
                          </h4>
                        </div>
                        <div className="space-y-2">
                          {data.coWriters.map((writer, idx) => (
                            <div key={idx} className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                {writer.name}
                              </span>
                              <span className={`px-2 py-0.5 rounded-full text-xs font-bold border ${getConfidenceColor(writer.confidence)}`}>
                                {writer.confidence}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {data.riskFlags.length > 0 && (
                      <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4 border border-amber-200 dark:border-amber-800/30">
                        <div className="flex items-start gap-3">
                          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <h4 className="font-bold text-sm text-amber-900 dark:text-amber-100 mb-2">Risk Flags</h4>
                            {data.riskFlags.map((flag, idx) => (
                              <p key={idx} className="text-sm text-amber-800 dark:text-amber-200">
                                {flag.message}
                              </p>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {data.opportunities.length > 0 && (
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-5 border border-emerald-200 dark:border-emerald-800/30 mb-4">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Market Opportunities</h3>
                      </div>
                      <div className="space-y-3">
                        {data.opportunities.map((opp, idx) => (
                          <div key={idx} className="flex items-start gap-3 bg-white dark:bg-slate-900/50 rounded-lg p-3 border border-emerald-200 dark:border-emerald-800/50">
                            <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-slate-700 dark:text-slate-300">{opp.message}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 sticky bottom-0 bg-white dark:bg-slate-900 pb-2">
                    <button
                      onClick={onClose}
                      disabled={isSaving}
                      className="min-h-[44px] px-6 py-2.5 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
                    >
                      Close
                    </button>
                    <button
                      onClick={handleAddToPipeline}
                      disabled={isSaving}
                      className="min-h-[44px] px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-lg transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 touch-manipulation"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        'Add to Pipeline'
                      )}
                    </button>
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
