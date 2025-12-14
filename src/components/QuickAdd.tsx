import { Fragment } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { Plus, UserPlus, Music } from 'lucide-react';

interface QuickAddProps {
  onAddBuyer: () => void;
  onAddDeal: () => void;
}

export function QuickAdd({ onAddBuyer, onAddDeal }: QuickAddProps) {
  return (
    <Menu as="div" className="relative">
      <Menu.Button className="w-full min-h-[44px] bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)]">
        <Plus className="w-5 h-5" />
        Quick Add
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute left-0 right-0 mt-2 bg-slate-900 backdrop-blur-md rounded-lg shadow-lg border border-slate-800 focus:outline-none z-50 overflow-hidden">
          <Menu.Item>
            {({ active }) => (
              <button
                onClick={onAddBuyer}
                className={`w-full min-h-[44px] flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                  active ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-300'
                }`}
              >
                <UserPlus className="w-5 h-5" />
                <div>
                  <div className="font-semibold text-sm">Add Buyer Contact</div>
                  <div className="text-xs text-slate-500">Add to your private network</div>
                </div>
              </button>
            )}
          </Menu.Item>

          <Menu.Item>
            {({ active }) => (
              <button
                onClick={onAddDeal}
                className={`w-full min-h-[44px] flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                  active ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-300'
                }`}
              >
                <Music className="w-5 h-5" />
                <div>
                  <div className="font-semibold text-sm">Add Off-Market Deal</div>
                  <div className="text-xs text-slate-500">Manual catalog entry</div>
                </div>
              </button>
            )}
          </Menu.Item>
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
