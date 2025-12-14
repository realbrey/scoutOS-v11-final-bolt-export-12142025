import { useState } from 'react';
import { catalogData, CatalogItem } from '../data/catalogData';
import { Building2, CheckCircle, Star, UserPlus, Mail, Phone } from 'lucide-react';
import { useBuyerData, PrivateBuyer } from '../hooks/useBuyerData';
import { AddBuyerModal } from './AddBuyerModal';
import { useToast } from '../context/ToastContext';

interface Buyer {
  name: string;
  type: string;
  focus: string;
  avgDealSize: string;
}

function getRecommendedBuyers(item: CatalogItem): Buyer[] {
  const buyers: Buyer[] = [];

  if ((item.genre === 'Pop' || item.genre === 'Rock') && item.value > 10000000) {
    buyers.push(
      { name: 'Hipgnosis', type: 'Fund', focus: 'Major Pop/Rock Catalogs', avgDealSize: '$10M-$100M' },
      { name: 'Primary Wave', type: 'Fund', focus: 'Iconic Rock & Pop', avgDealSize: '$5M-$50M' },
      { name: 'Universal Music Publishing', type: 'Major Publisher', focus: 'Global Pop Hits', avgDealSize: '$10M+' }
    );
  } else if (item.genre === 'Hip-Hop' || item.genre === 'R&B') {
    buyers.push(
      { name: 'Empire', type: 'Distributor/Publisher', focus: 'Hip-Hop & R&B', avgDealSize: '$1M-$20M' },
      { name: 'Stem', type: 'Platform', focus: 'Independent Hip-Hop', avgDealSize: '$500K-$10M' },
      { name: 'Influence Media', type: 'Fund', focus: 'Urban Music', avgDealSize: '$2M-$15M' }
    );
  } else if (item.value < 1000000) {
    buyers.push(
      { name: 'Royalty Exchange', type: 'Marketplace', focus: 'Small-Mid Catalogs', avgDealSize: '$50K-$2M' },
      { name: 'SongVest', type: 'Fractional Marketplace', focus: 'Emerging Artists', avgDealSize: '$10K-$500K' }
    );
  } else if (item.genre === 'Indie') {
    buyers.push(
      { name: 'Kobalt', type: 'Independent Publisher', focus: 'Indie & Alternative', avgDealSize: '$500K-$10M' },
      { name: 'BMG Rights Management', type: 'Publisher', focus: 'Indie & Rock', avgDealSize: '$1M-$20M' },
      { name: 'Downtown Music', type: 'Independent', focus: 'Indie Artists', avgDealSize: '$500K-$5M' }
    );
  } else {
    buyers.push(
      { name: 'Concord Music', type: 'Publisher', focus: 'Diverse Catalog', avgDealSize: '$2M-$30M' },
      { name: 'Round Hill Music', type: 'Fund', focus: 'Mid-Size Catalogs', avgDealSize: '$1M-$15M' },
      { name: 'Reservoir Media', type: 'Independent Publisher', focus: 'Multi-Genre', avgDealSize: '$1M-$10M' }
    );
  }

  return buyers;
}

export function BuyerMatch() {
  const targetAssets = catalogData.filter((item) => item.status === 'TARGET' && item.value > 0);
  const [selectedAsset, setSelectedAsset] = useState<CatalogItem | null>(
    targetAssets.length > 0 ? targetAssets[0] : null
  );
  const [isAddBuyerOpen, setIsAddBuyerOpen] = useState(false);
  const { buyers, addBuyer } = useBuyerData();
  const { addToast } = useToast();

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const recommendedBuyers = selectedAsset ? getRecommendedBuyers(selectedAsset) : [];

  const isPerfectMatch = (buyer: PrivateBuyer, asset: CatalogItem): boolean => {
    const genreMatch = buyer.target_genre.toLowerCase() === asset.genre.toLowerCase();
    const budgetMatch = buyer.max_budget >= asset.value;
    return genreMatch && budgetMatch;
  };

  const matchingPrivateBuyers = selectedAsset
    ? buyers.filter((buyer) => isPerfectMatch(buyer, selectedAsset))
    : [];

  const otherPrivateBuyers = selectedAsset
    ? buyers.filter((buyer) => !isPerfectMatch(buyer, selectedAsset))
    : buyers;

  const handleAddBuyer = async (buyerData: any) => {
    const result = await addBuyer(buyerData);
    if (result.success) {
      addToast('Buyer contact added successfully', 'success', 3000);
    }
    return result;
  };

  return (
    <div className="p-4 md:p-6">
      <AddBuyerModal
        isOpen={isAddBuyerOpen}
        onClose={() => setIsAddBuyerOpen(false)}
        onAdd={handleAddBuyer}
      />

      <div className="mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">Buyer Match</h2>
        <p className="text-sm md:text-base text-slate-400">Find the right buyer for your catalog assets</p>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-white tracking-tight mb-4">Select Asset</h3>

          {targetAssets.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              No target assets available. Add some deals to your targets first.
            </div>
          ) : (
            <div className="space-y-3 max-h-96 md:max-h-[calc(100vh-350px)] overflow-y-auto pr-2">
              {targetAssets.map((asset) => (
                <button
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className={`w-full min-h-[44px] text-left p-4 rounded-lg border-2 transition-all ${
                    selectedAsset?.id === asset.id
                      ? 'border-emerald-400 bg-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                      : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-white">{asset.song}</h4>
                      <p className="text-sm text-slate-400">{asset.artist}</p>
                    </div>
                    {selectedAsset?.id === asset.id && (
                      <CheckCircle className="w-5 h-5 text-emerald-400" />
                    )}
                  </div>
                  <div className="flex gap-4 text-xs">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-slate-700 text-slate-300">
                      {asset.genre}
                    </span>
                    <span className="font-semibold text-white">
                      {formatCurrency(asset.value)}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-white tracking-tight mb-4">AI Recommendations</h3>

          {!selectedAsset ? (
            <div className="text-center py-12 text-slate-500">
              Select an asset to see recommended buyers
            </div>
          ) : (
            <>
              <div className="mb-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <h4 className="font-semibold text-white mb-1">{selectedAsset.song}</h4>
                <div className="flex gap-3 text-sm text-slate-400">
                  <span>Genre: {selectedAsset.genre}</span>
                  <span>•</span>
                  <span>Value: {formatCurrency(selectedAsset.value)}</span>
                </div>
              </div>

              <div className="space-y-4 max-h-[calc(100vh-450px)] overflow-y-auto pr-2">
                {recommendedBuyers.map((buyer, index) => (
                  <div
                    key={index}
                    className="p-4 border border-slate-700 rounded-lg hover:border-emerald-400 hover:bg-emerald-500/10 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-emerald-500/20 rounded-lg">
                        <Building2 className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white mb-1">{buyer.name}</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Type:</span>
                            <span className="text-white">{buyer.type}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Focus:</span>
                            <span className="text-white">{buyer.focus}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Avg Deal Size:</span>
                            <span className="font-semibold text-emerald-400">
                              {buyer.avgDealSize}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white tracking-tight">My Private Network</h3>
            <button
              onClick={() => setIsAddBuyerOpen(true)}
              className="min-h-[44px] inline-flex items-center gap-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]"
            >
              <UserPlus className="w-4 h-4" />
              Add Contact
            </button>
          </div>

          {buyers.length === 0 ? (
            <div className="text-center py-12">
              <UserPlus className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 mb-4">No private contacts yet</p>
              <button
                onClick={() => setIsAddBuyerOpen(true)}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]"
              >
                <UserPlus className="w-4 h-4" />
                Add Your First Contact
              </button>
            </div>
          ) : (
            <div className="space-y-4 max-h-[calc(100vh-450px)] overflow-y-auto pr-2">
              {matchingPrivateBuyers.length > 0 && (
                <>
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-400 bg-emerald-500/20 px-3 py-2 rounded-lg">
                    <Star className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                    Perfect Matches
                  </div>
                  {matchingPrivateBuyers.map((buyer) => (
                    <div
                      key={buyer.id}
                      className="p-4 border-2 border-emerald-400 bg-emerald-500/20 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-emerald-500 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.5)]">
                          <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-white">{buyer.name}</h4>
                            <Star className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                          </div>
                          <p className="text-sm text-slate-400 mb-2">{buyer.firm}</p>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Genre:</span>
                              <span className="text-white">{buyer.target_genre}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Max Budget:</span>
                              <span className="font-semibold text-emerald-400">
                                {formatCurrency(buyer.max_budget)}
                              </span>
                            </div>
                            {buyer.email && (
                              <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                                <Mail className="w-3 h-3" />
                                {buyer.email}
                              </div>
                            )}
                            {buyer.phone && (
                              <div className="flex items-center gap-2 text-xs text-slate-400">
                                <Phone className="w-3 h-3" />
                                {buyer.phone}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {otherPrivateBuyers.length > 0 && (
                <>
                  {matchingPrivateBuyers.length > 0 && (
                    <div className="text-sm font-semibold text-slate-400 px-3 py-2">
                      Other Contacts
                    </div>
                  )}
                  {otherPrivateBuyers.map((buyer) => (
                    <div
                      key={buyer.id}
                      className="p-4 border border-slate-700 rounded-lg hover:border-slate-600 bg-slate-800/30 transition-all"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-slate-700 rounded-lg">
                          <Building2 className="w-5 h-5 text-slate-400" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white mb-1">{buyer.name}</h4>
                          <p className="text-sm text-slate-400 mb-2">{buyer.firm}</p>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-400">Genre:</span>
                              <span className="text-white">{buyer.target_genre}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-400">Max Budget:</span>
                              <span className="font-semibold text-white">
                                {formatCurrency(buyer.max_budget)}
                              </span>
                            </div>
                            {buyer.email && (
                              <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                                <Mail className="w-3 h-3" />
                                {buyer.email}
                              </div>
                            )}
                            {buyer.phone && (
                              <div className="flex items-center gap-2 text-xs text-slate-400">
                                <Phone className="w-3 h-3" />
                                {buyer.phone}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
