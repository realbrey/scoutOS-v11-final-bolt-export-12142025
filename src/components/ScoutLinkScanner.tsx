import { useState } from 'react';
import { Sparkles, Loader2, Link as LinkIcon } from 'lucide-react';
import { AssetAnalysisModal } from './AssetAnalysisModal';
import { useToast } from '../context/ToastContext';
import { supabase } from '../lib/supabase';

type ConnectionStatus = 'idle' | 'connecting' | 'success' | 'simulation';

export function ScoutLinkScanner() {
  const [spotifyUrl, setSpotifyUrl] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [analysisStep, setAnalysisStep] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('idle');
  const { addToast } = useToast();

  const isProduction = window.location.hostname !== 'localhost' &&
                      !window.location.hostname.includes('127.0.0.1') &&
                      window.location.hostname.includes('netlify');

  const estimateValuation = (popularity: number, releaseYear: number): number => {
    const baseValue = popularity * 50000;
    const ageFactor = Math.max(0.5, 1 - (new Date().getFullYear() - releaseYear) * 0.02);
    return Math.round(baseValue * ageFactor);
  };

  const estimateStreams = (popularity: number): number => {
    const baseStreams = Math.pow(popularity, 2.5) * 1000000;
    return Math.round(baseStreams);
  };

  const generateGenresFromAudioFeatures = (audioFeatures: any): string[] => {
    const genres = [];

    if (audioFeatures) {
      if (audioFeatures.energy > 0.7) genres.push('High Energy');
      if (audioFeatures.danceability > 0.7) genres.push('Dance');
      if (audioFeatures.valence > 0.7) genres.push('Upbeat');
      else if (audioFeatures.valence < 0.3) genres.push('Melancholic');
      if (audioFeatures.tempo > 120) genres.push('Uptempo');
    }

    if (genres.length === 0) genres.push('Pop', 'Contemporary');

    return genres.slice(0, 3);
  };

  const simulateRightsHolders = (artistName: string, popularity: number) => {
    const numProducers = popularity > 70 ? 2 : 1;
    const numWriters = popularity > 80 ? 3 : popularity > 60 ? 2 : 1;

    const producers = [];
    for (let i = 0; i < numProducers; i++) {
      producers.push({
        name: i === 0 ? artistName : `Producer ${i}`,
        confidence: popularity > 70 ? 'High' : 'Medium'
      });
    }

    const coWriters = [];
    for (let i = 0; i < numWriters; i++) {
      coWriters.push({
        name: i === 0 ? artistName : `Co-Writer ${String.fromCharCode(65 + i)}`,
        confidence: popularity > 70 ? 'High' : 'Medium'
      });
    }

    return { producers, coWriters, totalRightsHolders: numProducers + numWriters };
  };

  const getSimulatedData = () => ({
    song: 'Running Up That Hill',
    artist: 'Kate Bush',
    valuation: 2800000,
    streams: 1250000000,
    producers: [
      { name: 'Kate Bush', confidence: 'High' },
      { name: 'Jon Kelly', confidence: 'High' }
    ],
    coWriters: [
      { name: 'Kate Bush', confidence: 'High' }
    ],
    label: 'EMI Records',
    releaseYear: 1985,
    genres: ['Art Rock', 'Synth-pop'],
    riskFlags: [
      {
        type: 'warning',
        message: '2 Key Rights Holders Detected - Potential negotiation complexity'
      }
    ],
    opportunities: [
      {
        type: 'velocity',
        message: '+125% streaming velocity after Stranger Things S4 placement'
      },
      {
        type: 'catalog',
        message: 'Part of Kate Bush catalog - high value bundling opportunity'
      }
    ],
    imageUrl: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300',
    spotifyId: 'simulated',
    isrc: null
  });

  const getMockSpotifyData = () => {
    const trackIdMatch = spotifyUrl.match(/track\/([a-zA-Z0-9]+)/);
    const trackId = trackIdMatch ? trackIdMatch[1] : 'simulated';

    return {
      id: trackId,
      name: 'Song from Spotify (Simulated)',
      artists: [{ id: 'sim1', name: 'Simulated Artist' }],
      album: {
        name: 'Simulated Album',
        releaseDate: '2020-01-01',
        images: [
          { url: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300' }
        ]
      },
      popularity: 75,
      duration_ms: 240000,
      explicit: false,
      isrc: 'USSIM2000001',
      previewUrl: null,
      audioFeatures: {
        tempo: 120,
        key: 5,
        mode: 1,
        energy: 0.8,
        danceability: 0.7,
        valence: 0.6
      }
    };
  };

  const handleAnalyze = async () => {
    if (!spotifyUrl.trim()) return;

    setIsAnalyzing(true);
    setConnectionStatus('connecting');

    try {
      setAnalysisStep('ScoutOS connecting to DSPs...');
      await new Promise(resolve => setTimeout(resolve, 800));

      let spotifyData;

      if (!isProduction) {
        setAnalysisStep('Running in Development Mode...');
        await new Promise(resolve => setTimeout(resolve, 700));

        spotifyData = getMockSpotifyData();
        setConnectionStatus('simulation');
        addToast('Using Simulation Mode (CORS Protection)', 'info', 3000);
      } else {
        const response = await fetch(`/.netlify/functions/spotify-lookup?url=${encodeURIComponent(spotifyUrl)}`);

        setAnalysisStep('Extracting Metadata...');
        await new Promise(resolve => setTimeout(resolve, 700));

        if (!response.ok) {
          let errorData;
          try {
            errorData = await response.json();
          } catch {
            errorData = { error: `HTTP ${response.status}: ${response.statusText}` };
          }

          console.error('Spotify lookup failed:', response.status, errorData);
          addToast(`API Error: ${errorData.error || 'Unknown error'}`, 'error', 5000);

          if (errorData.fallbackToSimulation) {
            throw new Error('FALLBACK');
          }
          throw new Error(errorData.error || 'Failed to fetch track data');
        }

        spotifyData = await response.json();
        setConnectionStatus('success');
      }

      setAnalysisStep('Identifying Rights Holders...');
      await new Promise(resolve => setTimeout(resolve, 800));

      const artistName = spotifyData.artists[0]?.name || 'Unknown Artist';
      const releaseYear = parseInt(spotifyData.album.releaseDate.split('-')[0]);
      const valuation = estimateValuation(spotifyData.popularity, releaseYear);
      const streams = estimateStreams(spotifyData.popularity);
      const genres = generateGenresFromAudioFeatures(spotifyData.audioFeatures);
      const rightsHolders = simulateRightsHolders(artistName, spotifyData.popularity);

      const riskFlags = [];
      if (rightsHolders.totalRightsHolders > 3) {
        riskFlags.push({
          type: 'warning',
          message: `${rightsHolders.totalRightsHolders} Rights Holders Detected - Ownership Fragmented`
        });
      }
      if (!isProduction) {
        riskFlags.push({
          type: 'info',
          message: 'Simulation Mode - Deploy to Netlify to activate real API'
        });
      }

      const opportunities = [];
      if (spotifyData.popularity > 70) {
        opportunities.push({
          type: 'velocity',
          message: `High popularity score (${spotifyData.popularity}/100) indicates strong market position`
        });
      }
      if (releaseYear < 2000) {
        opportunities.push({
          type: 'catalog',
          message: 'Catalog asset - potential for sync licensing and evergreen value'
        });
      }

      const analysisResult = {
        song: spotifyData.name,
        artist: artistName,
        valuation,
        streams,
        producers: rightsHolders.producers,
        coWriters: rightsHolders.coWriters,
        label: spotifyData.album.name,
        releaseYear,
        genres,
        riskFlags,
        opportunities,
        imageUrl: spotifyData.album.images[0]?.url || null,
        spotifyId: spotifyData.id,
        isrc: spotifyData.isrc || null
      };

      setAnalysisData(analysisResult);

    } catch (error) {
      console.error('Spotify lookup failed:', error);

      if (error instanceof Error && error.message === 'FALLBACK') {
        setConnectionStatus('simulation');
        addToast('Spotify API not configured - using demo data', 'info', 3000);
      } else {
        setConnectionStatus('simulation');
        addToast('Failed to fetch real data - using simulation', 'info', 3000);
      }

      setAnalysisStep('Identifying Rights Holders...');
      await new Promise(resolve => setTimeout(resolve, 500));

      setAnalysisData(getSimulatedData());
    }

    setIsAnalyzing(false);
    setIsModalOpen(true);
    setSpotifyUrl('');

    setTimeout(() => setConnectionStatus('idle'), 3000);
  };

  const handleSaveAsset = async (assetData: any) => {
    try {
      if (!supabase) {
        addToast('Database not configured - cannot save asset', 'error', 3000);
        return;
      }

      console.log('--- SAVING ASSET TO PIPELINE ---');
      console.log('Asset Data:', assetData);

      const catalogItem = {
        title: assetData.song || 'Unknown Asset',
        artist: assetData.artist || 'Unknown Artist',
        valuation: parseFloat(assetData.valuation) || 0,
        streams: parseInt(assetData.streams) || 0,
        image_url: assetData.imageUrl || null,
        label: assetData.label || '',
        release_year: parseInt(assetData.releaseYear) || new Date().getFullYear(),
        genres: assetData.genres || [],
        producers: assetData.producers || [],
        co_writers: assetData.coWriters || [],
        risk_flags: assetData.riskFlags || [],
        opportunities: assetData.opportunities || [],
        spotify_id: assetData.spotifyId || null,
        isrc: assetData.isrc || null,
        status: 'Lead'
      };

      console.log('Prepared catalog item:', catalogItem);

      const { data, error } = await supabase
        .from('catalog_items')
        .insert([catalogItem])
        .select()
        .single();

      if (error) {
        console.error('Supabase INSERT FAILED:', error.message, error);
        throw error;
      }

      console.log('Catalog item inserted successfully:', data);

      const { error: pipelineError } = await supabase
        .from('pipeline_items')
        .insert([
          {
            catalog_item_id: data.id,
            stage: 'lead',
            position: 0
          }
        ]);

      if (pipelineError) {
        console.error('Pipeline INSERT FAILED:', pipelineError.message, pipelineError);
        throw pipelineError;
      }

      console.log('Asset added to pipeline successfully');
      addToast('Asset added to pipeline successfully', 'success', 3000);
    } catch (error) {
      console.error('Error saving asset:', error);
      addToast('Failed to save asset to pipeline', 'error', 3000);
      throw error;
    }
  };

  return (
    <>
      <div className="mb-6 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-900/80 dark:via-slate-900/50 dark:to-slate-800/50 backdrop-blur-xl rounded-xl border-2 border-slate-300/50 dark:border-slate-700/50 shadow-2xl overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDE2LDE4NSwxMjksMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

        <div className="relative p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                Scout Link Scanner
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Instant AI-powered asset analysis from any streaming platform
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative group">
              <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500 group-focus-within:text-emerald-600 dark:group-focus-within:text-emerald-400 transition-colors" />
              <input
                type="text"
                value={spotifyUrl}
                onChange={(e) => setSpotifyUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                placeholder="Paste Spotify URL or ISRC (e.g. open.spotify.com/track/...)"
                disabled={isAnalyzing}
                className="w-full pl-12 pr-4 py-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border-2 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 rounded-xl text-lg focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={!spotifyUrl.trim() || isAnalyzing}
              className="min-h-[56px] px-8 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 disabled:from-slate-400 disabled:to-slate-300 dark:disabled:from-slate-700 dark:disabled:to-slate-600 text-white font-bold rounded-xl transition-all disabled:cursor-not-allowed disabled:opacity-50 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span className="hidden sm:inline">Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Analyze Asset</span>
                </>
              )}
            </button>
          </div>

          {(isAnalyzing || connectionStatus !== 'idle') && (
            <div className="mt-6 space-y-3">
              {isAnalyzing && (
                <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 backdrop-blur-sm rounded-lg border border-emerald-200 dark:border-emerald-800/30">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-spin flex-shrink-0" />
                    <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100 animate-pulse">
                      {analysisStep}
                    </p>
                  </div>
                </div>
              )}

              {connectionStatus !== 'idle' && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Connection Status:</span>
                  {connectionStatus === 'connecting' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-700">
                      <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                      Connecting...
                    </span>
                  )}
                  {connectionStatus === 'success' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-medium border border-emerald-200 dark:border-emerald-800">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                      Data Extracted
                    </span>
                  )}
                  {connectionStatus === 'simulation' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded-full text-xs font-medium border border-amber-200 dark:border-amber-800">
                      <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                      Using Simulation (CORS Protection)
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {analysisData && (
        <AssetAnalysisModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          data={analysisData}
          onSave={handleSaveAsset}
        />
      )}
    </>
  );
}
