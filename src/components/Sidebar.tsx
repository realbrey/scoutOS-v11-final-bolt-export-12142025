import { Music2, RefreshCw, Sun, Moon, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { QuickAdd } from './QuickAdd';

interface SidebarProps {
  minValuation: number;
  onMinValuationChange: (value: number) => void;
  selectedStatuses: string[];
  onStatusChange: (status: string) => void;
  selectedRoles: string[];
  onRoleChange: (role: string) => void;
  onSync: () => void;
  isSyncing: boolean;
  lastUpdated: string;
  isMobileMenuOpen: boolean;
  onCloseMobileMenu: () => void;
  onOpenAddBuyer?: () => void;
  onOpenAddDeal?: () => void;
}

export function Sidebar({
  minValuation,
  onMinValuationChange,
  selectedStatuses,
  onStatusChange,
  selectedRoles,
  onRoleChange,
  onSync,
  isSyncing,
  lastUpdated,
  isMobileMenuOpen,
  onCloseMobileMenu,
  onOpenAddBuyer,
  onOpenAddDeal,
}: SidebarProps) {
  const statuses = ['TARGET', 'INVESTIGATE', 'BLOCKED'];
  const roles = ['Producer', 'Co-Writer', 'Artist'];
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40 pointer-events-auto"
          onClick={onCloseMobileMenu}
          style={{ pointerEvents: 'auto' }}
        />
      )}

      <div
        className={`
          w-80 bg-slate-100 dark:bg-black border-r border-slate-300 dark:border-slate-900 text-slate-900 dark:text-white h-screen flex flex-col
          fixed md:relative z-50
          transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="p-6 border-b border-slate-300 dark:border-slate-900">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Music2 className="w-8 h-8 text-emerald-500 dark:text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  ScoutOS<span className="text-emerald-500 dark:text-emerald-400">.ai</span>
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  Capital Operating System
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-slate-200 dark:bg-slate-900 hover:bg-slate-300 dark:hover:bg-slate-800 transition-colors border border-slate-300 dark:border-slate-800"
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? <Moon className="w-5 h-5 text-slate-700" /> : <Sun className="w-5 h-5 text-slate-400" />}
              </button>
              <button
                onClick={onCloseMobileMenu}
                className="md:hidden p-2 rounded-lg bg-slate-200 dark:bg-slate-900 hover:bg-slate-300 dark:hover:bg-slate-800 transition-colors border border-slate-300 dark:border-slate-800"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="space-y-3">
          <QuickAdd
            onAddBuyer={() => onOpenAddBuyer?.()}
            onAddDeal={() => onOpenAddDeal?.()}
          />

          <button
            onClick={onSync}
            disabled={isSyncing}
            className="w-full min-h-[44px] bg-slate-300 dark:bg-slate-900 hover:bg-slate-400 dark:hover:bg-slate-800 disabled:bg-slate-200 dark:disabled:bg-slate-950 disabled:cursor-not-allowed text-slate-900 dark:text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 border border-slate-400 dark:border-slate-800 hover:border-slate-500 dark:hover:border-slate-700"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            {isSyncing ? 'Syncing...' : 'Sync Catalog'}
          </button>
          {lastUpdated && (
            <p className="text-xs text-slate-600 dark:text-slate-500 mt-2 text-center">
              Last updated: {lastUpdated}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-4 text-slate-700 dark:text-slate-300 tracking-tight">
            Min Valuation: ${(minValuation / 1000000).toFixed(1)}M
          </label>
          <input
            type="range"
            min="0"
            max="20000000"
            step="500000"
            value={minValuation}
            onChange={(e) => onMinValuationChange(Number(e.target.value))}
            className="w-full h-3 bg-slate-300 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <div className="flex justify-between text-xs text-slate-600 dark:text-slate-500 mt-2">
            <span>$0M</span>
            <span>$20M</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300 tracking-tight">
            Status
          </label>
          <div className="space-y-2">
            {statuses.map((status) => (
              <label key={status} className="flex items-center gap-2 cursor-pointer hover:text-slate-900 dark:hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={selectedStatuses.includes(status)}
                  onChange={() => onStatusChange(status)}
                  className="w-4 h-4 rounded border-slate-400 dark:border-slate-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-white dark:focus:ring-offset-black bg-slate-200 dark:bg-slate-900"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">{status}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-3 text-slate-700 dark:text-slate-300 tracking-tight">
            Role
          </label>
          <div className="space-y-2">
            {roles.map((role) => (
              <label key={role} className="flex items-center gap-2 cursor-pointer hover:text-slate-900 dark:hover:text-white transition-colors">
                <input
                  type="checkbox"
                  checked={selectedRoles.includes(role)}
                  onChange={() => onRoleChange(role)}
                  className="w-4 h-4 rounded border-slate-400 dark:border-slate-700 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-white dark:focus:ring-offset-black bg-slate-200 dark:bg-slate-900"
                />
                <span className="text-sm text-slate-600 dark:text-slate-400">{role}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

        <div className="p-6 border-t border-slate-300 dark:border-slate-900 space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse drop-shadow-[0_0_6px_rgba(16,185,129,0.8)]"></div>
            <span className="text-slate-600 dark:text-slate-400">Spotify API: Connected</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-emerald-500 rounded-full drop-shadow-[0_0_6px_rgba(16,185,129,0.8)]"></div>
            <span className="text-slate-600 dark:text-slate-400">Database: Live</span>
          </div>
          <div className="pt-3 border-t border-slate-300 dark:border-slate-800">
            <p className="text-xs text-center text-slate-500 dark:text-slate-500 font-medium">
              Powered by ScoutOS Neural Engine
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
