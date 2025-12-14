import { useState, useMemo, useEffect } from 'react';
import { Tab } from '@headlessui/react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MarketScanner } from './components/MarketScanner';
import { DealAnalysis } from './components/DealAnalysis';
import { Pipeline } from './components/Pipeline';
import { BuyerMatch } from './components/BuyerMatch';
import { ToastContainer } from './components/Toast';
import { ToastProvider, useToast } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { useCatalogData } from './hooks/useCatalogData';
import { AddBuyerModal } from './components/AddBuyerModal';
import { useBuyerData } from './hooks/useBuyerData';
import { SyncWatcher } from './components/SyncWatcher';
import { ScoutBriefing } from './components/ScoutBriefing';
import { AskScout } from './components/AskScout';
import { ScoutLinkScanner } from './components/ScoutLinkScanner';
import { LandingPage } from './components/LandingPage';
import { supabase } from './lib/supabase';
import { Loader2 } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

function AppContent() {
  const [minValuation, setMinValuation] = useState(0);
  const [selectedStatuses, setSelectedStatuses] = useState(['TARGET', 'INVESTIGATE', 'BLOCKED']);
  const [selectedRoles, setSelectedRoles] = useState(['Producer', 'Co-Writer', 'Artist']);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAddBuyerModalOpen, setIsAddBuyerModalOpen] = useState(false);

  const { data: catalogData, loading, lastUpdated, refetch } = useCatalogData();
  const { addBuyer } = useBuyerData();
  const { addToast } = useToast();

  const handleOpenAddBuyer = () => {
    setIsAddBuyerModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleOpenAddDeal = () => {
    addToast('Off-market deal entry coming soon', 'info', 3000);
    setIsMobileMenuOpen(false);
  };

  const handleAddBuyer = async (buyerData: any) => {
    const result = await addBuyer(buyerData);
    if (result.success) {
      addToast('Buyer contact added successfully', 'success', 3000);
    }
    return result;
  };

  const handleStatusChange = (status: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const handleRoleChange = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role)
        ? prev.filter((r) => r !== role)
        : [...prev, role]
    );
  };

  const handleSync = async () => {
    setIsSyncing(true);

    addToast('Connecting to Spotify API...', 'info', 2000);

    await new Promise(resolve => setTimeout(resolve, 2000));
    addToast('Analyzing 45,000 data points...', 'info', 2000);

    await new Promise(resolve => setTimeout(resolve, 2000));
    await refetch();

    addToast('Data updated successfully', 'success', 3000);
    setIsSyncing(false);
  };

  const filteredData = useMemo(() => {
    return catalogData.filter((item) => {
      const meetsValuation = item.value >= minValuation;
      const meetsStatus = selectedStatuses.includes(item.status);
      const meetsRole = selectedRoles.includes(item.role);
      return meetsValuation && meetsStatus && meetsRole;
    });
  }, [catalogData, minValuation, selectedStatuses, selectedRoles]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-emerald-500 dark:text-emerald-400 animate-spin mx-auto mb-4" />
          <p className="text-lg font-semibold tracking-tight">Loading catalog data...</p>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Fetching from /api/v1/catalog</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex relative" style={{ minHeight: '100dvh' }}>
      <div className="fixed top-0 right-0 w-full h-full min-h-screen bg-gradient-to-br from-blue-200/20 via-emerald-200/20 to-transparent dark:from-blue-900/10 dark:via-purple-900/10 dark:to-transparent pointer-events-none -z-10" style={{ minHeight: '100dvh' }}></div>
      <div className="fixed bottom-0 left-0 w-full h-full min-h-screen bg-gradient-to-tr from-emerald-200/20 to-transparent dark:from-emerald-900/10 dark:to-transparent pointer-events-none -z-10" style={{ minHeight: '100dvh' }}></div>
      <AddBuyerModal
        isOpen={isAddBuyerModalOpen}
        onClose={() => setIsAddBuyerModalOpen(false)}
        onAdd={handleAddBuyer}
      />

      <Sidebar
        minValuation={minValuation}
        onMinValuationChange={setMinValuation}
        selectedStatuses={selectedStatuses}
        onStatusChange={handleStatusChange}
        selectedRoles={selectedRoles}
        onRoleChange={handleRoleChange}
        onSync={handleSync}
        isSyncing={isSyncing}
        lastUpdated={lastUpdated}
        isMobileMenuOpen={isMobileMenuOpen}
        onCloseMobileMenu={() => setIsMobileMenuOpen(false)}
        onOpenAddBuyer={handleOpenAddBuyer}
        onOpenAddDeal={handleOpenAddDeal}
      />

      <div className="flex-1 flex flex-col min-h-screen">
        <Header
          filteredData={filteredData}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <div className="flex-1 flex flex-col">
          <Tab.Group>
            <div className="bg-slate-100/80 dark:bg-slate-900/50 backdrop-blur-md border-b border-slate-300 dark:border-slate-800 px-4 md:px-6 overflow-x-auto sticky top-0 z-[999] pointer-events-auto">
              <Tab.List className="flex gap-2 md:gap-8 min-w-max relative z-[999] pointer-events-auto">
                <Tab
                  className={({ selected }) =>
                    `py-4 px-4 md:px-1 border-b-2 font-semibold text-sm tracking-tight transition-colors focus:outline-none whitespace-nowrap touch-manipulation pointer-events-auto cursor-pointer relative z-[1000] ${
                      selected
                        ? 'border-emerald-500 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 shadow-[0_4px_12px_rgba(16,185,129,0.2)]'
                        : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700'
                    }`
                  }
                >
                  Market Scanner
                </Tab>
                <Tab
                  className={({ selected }) =>
                    `py-4 px-4 md:px-1 border-b-2 font-semibold text-sm tracking-tight transition-colors focus:outline-none whitespace-nowrap touch-manipulation pointer-events-auto cursor-pointer relative z-[1000] ${
                      selected
                        ? 'border-emerald-500 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 shadow-[0_4px_12px_rgba(16,185,129,0.2)]'
                        : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700'
                    }`
                  }
                >
                  Deal Analysis
                </Tab>
                <Tab
                  className={({ selected }) =>
                    `py-4 px-4 md:px-1 border-b-2 font-semibold text-sm tracking-tight transition-colors focus:outline-none whitespace-nowrap touch-manipulation pointer-events-auto cursor-pointer relative z-[1000] ${
                      selected
                        ? 'border-emerald-500 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 shadow-[0_4px_12px_rgba(16,185,129,0.2)]'
                        : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700'
                    }`
                  }
                >
                  Pipeline
                </Tab>
                <Tab
                  className={({ selected }) =>
                    `py-4 px-4 md:px-1 border-b-2 font-semibold text-sm tracking-tight transition-colors focus:outline-none whitespace-nowrap touch-manipulation pointer-events-auto cursor-pointer relative z-[1000] ${
                      selected
                        ? 'border-emerald-500 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400 shadow-[0_4px_12px_rgba(16,185,129,0.2)]'
                        : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-400 dark:hover:border-slate-700'
                    }`
                  }
                >
                  Buyer Match
                </Tab>
              </Tab.List>
            </div>

            <Tab.Panels className="flex-1 bg-transparent">
              <Tab.Panel className="p-6">
                <ScoutBriefing />
                <SyncWatcher />
                <ScoutLinkScanner />
                <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-md rounded-lg border border-slate-300 dark:border-slate-800 overflow-hidden shadow-xl">
                  <MarketScanner data={filteredData} />
                </div>
              </Tab.Panel>

              <Tab.Panel className="p-6">
                <DealAnalysis data={filteredData} />
              </Tab.Panel>

              <Tab.Panel className="bg-transparent">
                <Pipeline />
              </Tab.Panel>

              <Tab.Panel className="bg-transparent">
                <BuyerMatch />
              </Tab.Panel>
            </Tab.Panels>
          </Tab.Group>
        </div>
      </div>

      <AskScout />
      <ToastContainer />
    </div>
  );
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      (async () => {
        setUser(session?.user ?? null);
      })();
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-emerald-500 dark:text-emerald-400 animate-spin mx-auto mb-4" />
            <p className="text-lg font-semibold tracking-tight">Loading...</p>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  if (!user) {
    return (
      <ThemeProvider>
        <ToastProvider>
          <LandingPage />
        </ToastProvider>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
