import { useMemo, useState } from 'react';
import { usePipelineData, PipelineStage, CatalogItemFromDB } from '../hooks/usePipelineData';
import { ArrowRight, X, Plus } from 'lucide-react';
import { OffMarketDealForm } from './OffMarketDealForm';

interface PipelineColumn {
  stage: PipelineStage;
  title: string;
  description: string;
}

const columns: PipelineColumn[] = [
  { stage: 'lead', title: 'Lead / Outreach', description: 'Newly identified targets' },
  { stage: 'negotiation', title: 'Negotiation / NDA', description: 'Active conversations' },
  { stage: 'diligence', title: 'Due Diligence', description: 'Auditing financials' },
  { stage: 'closed', title: 'Closed', description: 'Deal done' },
];

export function Pipeline() {
  const { data: pipelineItems, loading, updateStage, removeFromPipeline, updateStatus, refetch } = usePipelineData();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const pipelineWithCatalog = useMemo(() => {
    return pipelineItems.filter((item) => item.catalogItem != null);
  }, [pipelineItems]);

  const getItemsByStage = (stage: PipelineStage) => {
    return pipelineWithCatalog.filter((item) => item.stage === stage);
  };

  const getStageMetrics = (stage: PipelineStage) => {
    const items = getItemsByStage(stage);
    const totalValue = items.reduce((sum, item) => sum + (item.catalogItem?.valuation ?? 0), 0);
    const totalCommission = totalValue * 0.1;
    return { count: items.length, totalValue, totalCommission };
  };

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const handleStageChange = async (itemId: string, newStage: PipelineStage) => {
    await updateStage(itemId, newStage);
  };

  const handleRemove = async (itemId: string) => {
    if (window.confirm('Are you sure you want to remove this deal? This will also delete the asset from the database.')) {
      await removeFromPipeline(itemId);
    }
  };

  const handleFormSuccess = () => {
    refetch(); // Refresh data after adding new deal
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-slate-500">Loading pipeline...</div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      {isFormOpen && (
        <OffMarketDealForm 
          onClose={() => setIsFormOpen(false)} 
          onSuccess={handleFormSuccess} 
        />
      )}
      
      <div className="mb-4 md:mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2">Deal Pipeline</h2>
          <p className="text-sm md:text-base text-slate-400">Track your deals from lead to closing</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-emerald-900/20"
        >
          <Plus className="w-5 h-5" />
          Add Off-Market Deal Entry
        </button>
      </div>

      <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((column) => {
          const metrics = getStageMetrics(column.stage);
          const items = getItemsByStage(column.stage);

          return (
            <div key={column.stage} className="flex flex-col h-auto md:h-[calc(100vh-250px)]">
              <div className="bg-slate-900/50 backdrop-blur-md rounded-t-lg p-4 border-b-2 border-slate-800">
                <h3 className="font-semibold text-white tracking-tight mb-1">{column.title}</h3>
                <p className="text-xs text-slate-400 mb-3">{column.description}</p>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Deals:</span>
                    <span className="font-semibold text-white">{metrics.count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Value:</span>
                    <span className="font-semibold text-white">
                      {formatCurrency(metrics.totalValue)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Commission:</span>
                    <span className="font-semibold text-emerald-400">
                      {formatCurrency(metrics.totalCommission)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex-1 bg-slate-900/30 backdrop-blur-md rounded-b-lg p-3 overflow-y-auto space-y-3 border border-slate-800 border-t-0">
                {items.length === 0 ? (
                  <div className="text-center text-slate-500 text-sm py-8">
                    No deals in this stage
                  </div>
                ) : (
                  items.map((item) => (
                    <DealCard
                      key={item.id}
                      item={item.catalogItem!}
                      pipelineId={item.id}
                      currentStage={column.stage}
                      onStageChange={handleStageChange}
                      onRemove={handleRemove}
                      onStatusChange={updateStatus}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface DealCardProps {
  item: CatalogItemFromDB;
  pipelineId: string;
  currentStage: PipelineStage;
  onStageChange: (id: string, stage: PipelineStage) => void;
  onRemove: (id: string) => void;
  onStatusChange: (catalogItemId: number, status: string) => Promise<{ success: boolean; error?: any }>;
}

function DealCard({ item, pipelineId, currentStage, onStageChange, onRemove, onStatusChange }: DealCardProps) {
  const valuation = item.valuation ?? 0;
  const commission = valuation * 0.1;

  const formatCurrency = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    }
    return `$${(value / 1000).toFixed(0)}K`;
  };

  const formatNumber = (value: number | null | undefined) => {
    const num = value ?? 0;
    if (num >= 1000000000) {
      return `${(num / 1000000000).toFixed(1)}B`;
    }
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  const getNextStage = (): PipelineStage | null => {
    const stages: PipelineStage[] = ['lead', 'negotiation', 'diligence', 'closed'];
    const currentIndex = stages.indexOf(currentStage);
    return currentIndex < stages.length - 1 ? stages[currentIndex + 1] : null;
  };

  const nextStage = getNextStage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Lead':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Target':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Blocked':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-slate-500/20 text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-md rounded-lg shadow-sm border border-slate-800 p-4 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h4 className="font-semibold text-white text-sm leading-tight mb-1">
            {item.title}
          </h4>
          <p className="text-xs text-slate-400">{item.artist}</p>
        </div>
        <button
          onClick={() => onRemove(pipelineId)}
          className="text-slate-400 hover:text-red-400 transition-colors"
          title="Remove from pipeline"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mb-3">
        <label className="text-xs text-slate-400 block mb-1">Deal Status</label>
        <select
          value={item.status || 'Lead'}
          onChange={(e) => onStatusChange(item.id, e.target.value)}
          className={`w-full px-3 py-2 rounded-lg border text-xs font-medium transition-all ${getStatusColor(
            item.status || 'Lead'
          )} bg-slate-900/80 focus:outline-none focus:ring-2 focus:ring-emerald-500/50`}
        >
          <option value="Lead">Lead</option>
          <option value="Target">Target</option>
          <option value="Blocked">Blocked</option>
        </select>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-700">
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="text-slate-400">Valuation:</span>
          <span className="font-semibold text-white">{formatCurrency(valuation)}</span>
        </div>
        <div className="flex justify-between items-center text-xs mb-2">
          <span className="text-slate-400">Streams:</span>
          <span className="font-semibold text-white">{formatNumber(item.streams)}</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <span className="text-slate-400">Commission (10%):</span>
          <span className="font-bold text-emerald-400">{formatCurrency(commission)}</span>
        </div>
      </div>

      {nextStage && (
        <button
          onClick={() => onStageChange(pipelineId, nextStage)}
          className="mt-3 w-full min-h-[44px] bg-emerald-600 hover:bg-emerald-500 text-white text-xs md:text-sm font-medium py-2 px-3 rounded flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]"
        >
          Move Forward
          <ArrowRight className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
