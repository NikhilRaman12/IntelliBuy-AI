import React from 'react';
import { Currency, ProductCategory, ActiveTab } from '../types';
import { CURRENCY_CONFIGS } from '../utils/currency';
import { Sparkles, ShoppingBag, Scale, Award, RefreshCw } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  comparisonCount: number;
  onReset: () => void;
  totalProductsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  comparisonCount,
  onReset,
  totalProductsCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('chat')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-sm shadow-indigo-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-neutral-900 text-lg tracking-tight">IntelliBuy</span>
                <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  AI Decision Agent
                </span>
              </div>
              <p className="text-xs text-neutral-500 hidden sm:block">
                Intent · Constraints · Ranking · Comparison
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center space-x-1 sm:space-x-2 bg-neutral-100 p-1 rounded-xl border border-neutral-200">
            <button
              id="nav-tab-chat"
              onClick={() => setActiveTab('chat')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'chat'
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Advisor</span>
            </button>

            <button
              id="nav-tab-catalog"
              onClick={() => setActiveTab('catalog')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'catalog'
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Ranked Catalog</span>
            </button>

            <button
              id="nav-tab-compare"
              onClick={() => setActiveTab('compare')}
              className={`relative flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'compare'
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Compare</span>
              {comparisonCount > 0 && (
                <span className="w-5 h-5 flex items-center justify-center text-[11px] font-bold rounded-full bg-indigo-600 text-white ml-0.5">
                  {comparisonCount}
                </span>
              )}
            </button>

            <button
              id="nav-tab-decision"
              onClick={() => setActiveTab('decision')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'decision'
                  ? 'bg-white text-indigo-700 shadow-xs font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/60'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Why This Wins</span>
              <span className="md:hidden">Decision</span>
            </button>
          </nav>

          {/* Right Controls: Currency Selector & Reset */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Currency Selector */}
            <div className="flex items-center bg-neutral-50 border border-neutral-200 rounded-lg p-0.5 text-xs">
              {(['INR', 'USD', 'EUR', 'GBP'] as Currency[]).map((c) => (
                <button
                  key={c}
                  id={`currency-btn-${c}`}
                  onClick={() => setCurrency(c)}
                  className={`px-2 py-1 rounded font-medium transition-all ${
                    currency === c
                      ? 'bg-white text-neutral-900 shadow-2xs font-semibold border border-neutral-200'
                      : 'text-neutral-500 hover:text-neutral-800'
                  }`}
                  title={CURRENCY_CONFIGS[c].symbol + ' ' + c}
                >
                  {CURRENCY_CONFIGS[c].symbol} {c}
                </button>
              ))}
            </div>

            {/* Reset Button */}
            <button
              id="btn-reset-session"
              onClick={onReset}
              title="Reset query and session state"
              className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-all border border-neutral-200"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
