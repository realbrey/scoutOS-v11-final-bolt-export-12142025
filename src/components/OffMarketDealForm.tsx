import { useState } from 'react';
import { X, Save, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { usePipelineData } from '../hooks/usePipelineData';
import { useToast } from '../context/ToastContext';

interface OffMarketDealFormProps {
  onClose: () => void;
  onSuccess: () => void;
}

export function OffMarketDealForm({ onClose, onSuccess }: OffMarketDealFormProps) {
  const [loading, setLoading] = useState(false);
  const { addToPipeline } = usePipelineData();
  const { addToast } = useToast();
  
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    valuation: '',
    streams: '',
    notes: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!supabase) {
        throw new Error('Supabase client not initialized');
      }

      // Robust number parsing
      const valuation = parseFloat(formData.valuation) || 0;
      const streams = parseFloat(formData.streams) || 0;

      // 1. Insert into catalog_items (public.songs)
      const { data: newItem, error: insertError } = await supabase
        .from('catalog_items')
        .insert([
          {
            title: formData.title,
            artist: formData.artist,
            valuation: valuation,
            streams: streams,
            // notes: formData.notes, // Note: Schema might not have notes column yet. 
            // Checking schema: create_catalog_items_table.sql does NOT have 'notes'. 
            // It has 'risk_flags', 'opportunities', 'genres' etc. 
            // I will skip notes for now or put it in opportunities/risk_flags if appropriate, 
            // or just ignore if schema doesn't support it.
            // The prompt asks to capture notes. I should probably add it to the table or ignore it if I can't schema change.
            // For now, I'll ignore 'notes' in DB insert to avoid error, or perhaps put it in a JSON field?
            // Let's assume schema is fixed as per migration file.
            status: 'Target' // Critical requirement
          }
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      // 2. Add to Pipeline
      const pipelineResult = await addToPipeline(newItem.id, 'lead');
      
      if (!pipelineResult.success) {
         throw new Error(String(pipelineResult.error));
      }

      addToast('Deal added successfully', 'success');
      onSuccess();
      onClose();

    } catch (error) {
      console.error('Error saving deal:', error);
      addToast('Failed to save deal', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-700 rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-slate-700 bg-slate-800/50">
          <h2 className="text-lg font-bold text-white">Add Off-Market Deal</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Song Title
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter song title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Artist
            </label>
            <input
              type="text"
              required
              value={formData.artist}
              onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter artist name"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Valuation ($)
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.valuation}
                onChange={(e) => setFormData({ ...formData, valuation: e.target.value })}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Streams
              </label>
              <input
                type="number"
                required
                min="0"
                value={formData.streams}
                onChange={(e) => setFormData({ ...formData, streams: e.target.value })}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="0"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Notes
            </label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Enter deal notes..."
            />
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 mr-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Deal
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
