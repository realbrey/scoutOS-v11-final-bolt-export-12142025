import { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Building2, User, DollarSign, Mail, Phone, FileText } from 'lucide-react';
import { NewBuyerData } from '../hooks/useBuyerData';

interface AddBuyerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (buyer: NewBuyerData) => Promise<{ success: boolean; error?: string }>;
}

const GENRES = [
  'Pop',
  'Hip-Hop/Rap',
  'R&B',
  'Rock',
  'Country',
  'Electronic/Dance',
  'Latin',
  'Jazz',
  'Classical',
  'Alternative',
  'Indie',
  'Metal',
];

export function AddBuyerModal({ isOpen, onClose, onAdd }: AddBuyerModalProps) {
  const [formData, setFormData] = useState<NewBuyerData>({
    name: '',
    firm: '',
    target_genre: 'Pop',
    max_budget: 0,
    email: '',
    phone: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const result = await onAdd(formData);

    if (result.success) {
      setFormData({
        name: '',
        firm: '',
        target_genre: 'Pop',
        max_budget: 0,
        email: '',
        phone: '',
        notes: '',
      });
      onClose();
    } else {
      setError(result.error || 'Failed to add buyer');
    }

    setIsSubmitting(false);
  };

  const handleChange = (
    field: keyof NewBuyerData,
    value: string | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm pointer-events-auto" />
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
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-lg bg-slate-900 border border-slate-800 shadow-xl transition-all">
                <div className="bg-slate-900 px-6 py-4 flex items-center justify-between border-b border-slate-800">
                  <Dialog.Title className="text-xl font-bold text-white tracking-tight">
                    Add Buyer Contact
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-lg hover:bg-slate-800 transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                  {error && (
                    <div className="mb-4 p-3 bg-red-900/20 border border-red-800 rounded-lg">
                      <p className="text-sm text-red-400">{error}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        <User className="w-4 h-4 inline mr-1" />
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="John Smith"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        <Building2 className="w-4 h-4 inline mr-1" />
                        Firm *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firm}
                        onChange={(e) => handleChange('firm', e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Private Family Office"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Target Genre *
                      </label>
                      <select
                        required
                        value={formData.target_genre}
                        onChange={(e) => handleChange('target_genre', e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      >
                        {GENRES.map((genre) => (
                          <option key={genre} value={genre}>
                            {genre}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        <DollarSign className="w-4 h-4 inline mr-1" />
                        Max Budget *
                      </label>
                      <input
                        type="number"
                        required
                        min="0"
                        step="100000"
                        value={formData.max_budget}
                        onChange={(e) => handleChange('max_budget', Number(e.target.value))}
                        className="w-full min-h-[44px] px-4 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="5000000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        <Mail className="w-4 h-4 inline mr-1" />
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        <Phone className="w-4 h-4 inline mr-1" />
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-semibold text-white mb-2">
                      <FileText className="w-4 h-4 inline mr-1" />
                      Notes
                    </label>
                    <textarea
                      value={formData.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 bg-slate-800 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                      placeholder="Additional notes about this buyer..."
                    />
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 min-h-[44px] px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors border border-slate-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 min-h-[44px] px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]"
                    >
                      {isSubmitting ? 'Adding...' : 'Add Buyer'}
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
