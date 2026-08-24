import React from 'react';
import { ExtractedRequirements, Currency, ProductCategory } from '../types';
import { CURRENCY_CONFIGS, formatPrice, convertUSDToCurrency } from '../utils/currency';
import { Sliders, ShieldCheck, Heart, AlertCircle, CheckCircle2, X } from 'lucide-react';

interface RequirementPanelProps {
  requirements: ExtractedRequirements;
  onUpdateRequirements: (updated: ExtractedRequirements) => void;
  currency: Currency;
  onReset: () => void;
}

const CATEGORIES: { id: ProductCategory; label: string; icon: string }[] = [
  { id: 'laptops', label: 'Laptops', icon: '💻' },
  { id: 'smartphones', label: 'Smartphones', icon: '📱' },
  { id: 'audio', label: 'Headphones & Audio', icon: '🎧' },
  { id: 'monitors', label: 'Monitors', icon: '🖥️' },
  { id: 'keyboards', label: 'Keyboards', icon: '⌨️' },
  { id: 'smartwatches', label: 'Smartwatches', icon: '⌚' },
];

export const RequirementPanel: React.FC<RequirementPanelProps> = ({
  requirements,
  onUpdateRequirements,
  currency,
  onReset,
}) => {
  const maxBudgetUSD = requirements.hardConstraints.maxBudget 
    ? (currency === 'USD' 
        ? requirements.hardConstraints.maxBudget 
        : Math.round(requirements.hardConstraints.maxBudget / CURRENCY_CONFIGS[currency].rateToUSD))
    : 1200;

  const currentLocalBudget = requirements.hardConstraints.maxBudget || convertUSDToCurrency(1000, currency);

  // Determine budget slider bounds based on currency
  const maxSliderLimit = currency === 'INR' ? 200000 : 2500;
  const step = currency === 'INR' ? 2500 : 25;

  const handleCategoryChange = (cat: ProductCategory) => {
    onUpdateRequirements({
      ...requirements,
      category: cat,
      hardConstraints: {
        ...requirements.hardConstraints,
        category: cat,
      },
    });
  };

  const handleBudgetChange = (amount: number) => {
    onUpdateRequirements({
      ...requirements,
      hardConstraints: {
        ...requirements.hardConstraints,
        maxBudget: amount,
      },
    });
  };

  const handleToggleFeature = (feature: string) => {
    const existing = requirements.hardConstraints.requiredFeatures || [];
    const updated = existing.includes(feature)
      ? existing.filter((f) => f !== feature)
      : [...existing, feature];

    onUpdateRequirements({
      ...requirements,
      hardConstraints: {
        ...requirements.hardConstraints,
        requiredFeatures: updated,
      },
    });
  };

  const handleRAMChange = (ramGB: number | undefined) => {
    onUpdateRequirements({
      ...requirements,
      hardConstraints: {
        ...requirements.hardConstraints,
        minRAM_GB: ramGB,
      },
    });
  };

  const handleEcosystemChange = (eco: string | undefined) => {
    onUpdateRequirements({
      ...requirements,
      softPreferences: {
        ...requirements.softPreferences,
        preferredEcosystem: eco,
      },
    });
  };

  const handleUseCaseSelect = (useCase: string) => {
    onUpdateRequirements({
      ...requirements,
      softPreferences: {
        ...requirements.softPreferences,
        primaryUseCase: useCase,
      },
      useCaseDescription: useCase,
    });
  };

  const hardConstraintCount = [
    requirements.hardConstraints.maxBudget ? 1 : 0,
    requirements.hardConstraints.minRAM_GB ? 1 : 0,
    requirements.hardConstraints.category ? 1 : 0,
    ...(requirements.hardConstraints.requiredFeatures || []).map(() => 1),
    requirements.hardConstraints.inStockOnly ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs p-5 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
        <div className="flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-indigo-600" />
          <h2 className="font-semibold text-neutral-900 text-sm">Active Constraint Engine</h2>
        </div>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
          {hardConstraintCount} Hard Constraints
        </span>
      </div>

      {/* Category Pills */}
      <div>
        <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
          Product Category
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              id={`cat-select-${cat.id}`}
              onClick={() => handleCategoryChange(cat.id)}
              className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all text-left ${
                requirements.category === cat.id
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs font-semibold'
                  : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
              }`}
            >
              <span>{cat.icon}</span>
              <span className="truncate">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Strict Budget Constraint Slider */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <label className="text-xs font-semibold text-neutral-700 uppercase tracking-wider">
              Max Budget Limit (Hard Cap)
            </label>
          </div>
          <span className="text-sm font-bold text-neutral-900 bg-neutral-100 px-2 py-0.5 rounded-md border border-neutral-200">
            {currency === 'INR' ? '₹' : CURRENCY_CONFIGS[currency].symbol}
            {currentLocalBudget.toLocaleString()}
          </span>
        </div>
        <input
          type="range"
          id="budget-slider"
          min={currency === 'INR' ? 5000 : 50}
          max={maxSliderLimit}
          step={step}
          value={currentLocalBudget}
          onChange={(e) => handleBudgetChange(Number(e.target.value))}
          className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="flex justify-between text-[11px] text-neutral-400 mt-1">
          <span>{currency === 'INR' ? '₹5,000' : '$50'}</span>
          <span>{currency === 'INR' ? '₹2,00,000' : '$2,500'}</span>
        </div>
      </div>

      {/* Category Specific Hard Constraints */}
      {requirements.category === 'laptops' && (
        <div>
          <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
            Minimum RAM Requirement
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[undefined, 8, 16, 32].map((ram) => (
              <button
                key={ram || 'any'}
                onClick={() => handleRAMChange(ram)}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium border text-center transition-all ${
                  requirements.hardConstraints.minRAM_GB === ram
                    ? 'bg-indigo-600 text-white border-indigo-600 font-semibold'
                    : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                {ram ? `${ram}GB+` : 'Any'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Must-Have Feature Toggles */}
      <div>
        <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
          Must-Have Hardware Features
        </label>
        <div className="flex flex-wrap gap-1.5">
          {[
            'Active Noise Cancellation',
            'Dedicated GPU',
            'OLED',
            'Hot-swappable',
            'Mac Compatible',
            'Single-Cable USB-C PD',
          ].map((feat) => {
            const isSelected = (requirements.hardConstraints.requiredFeatures || []).includes(feat);
            return (
              <button
                key={feat}
                onClick={() => handleToggleFeature(feat)}
                className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-600 font-semibold'
                    : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                {isSelected && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
                {feat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Use Case (Soft Preference) */}
      <div>
        <div className="flex items-center space-x-1.5 mb-2">
          <Heart className="w-3.5 h-3.5 text-rose-500" />
          <label className="text-xs font-semibold text-neutral-700 uppercase tracking-wider">
            Primary Use Case (Soft Preference)
          </label>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            'Data Science & Code',
            'Gaming & Graphics',
            'Travel & Portability',
            'General Office',
            'Content Creation',
          ].map((uc) => {
            const isSelected = requirements.softPreferences.primaryUseCase?.toLowerCase().includes(uc.toLowerCase().split(' ')[0]);
            return (
              <button
                key={uc}
                onClick={() => handleUseCaseSelect(uc)}
                className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-violet-600 text-white border-violet-600 font-semibold'
                    : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                {uc}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ecosystem Compatibility */}
      <div>
        <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
          Preferred Ecosystem
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {[undefined, 'Apple', 'Windows', 'Android'].map((eco) => (
            <button
              key={eco || 'all'}
              onClick={() => handleEcosystemChange(eco)}
              className={`py-1.5 px-1 rounded-lg text-xs font-medium border text-center transition-all ${
                requirements.softPreferences.preferredEcosystem === eco
                  ? 'bg-indigo-600 text-white border-indigo-600 font-semibold'
                  : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
              }`}
            >
              {eco || 'Any'}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock Only Checkbox */}
      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
        <label className="flex items-center space-x-2 text-xs font-medium text-neutral-700 cursor-pointer">
          <input
            type="checkbox"
            checked={Boolean(requirements.hardConstraints.inStockOnly)}
            onChange={(e) =>
              onUpdateRequirements({
                ...requirements,
                hardConstraints: {
                  ...requirements.hardConstraints,
                  inStockOnly: e.target.checked,
                },
              })
            }
            className="rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
          />
          <span>In-Stock Deliverable Only</span>
        </label>

        <button
          onClick={onReset}
          className="text-xs text-neutral-500 hover:text-neutral-900 underline"
        >
          Reset All
        </button>
      </div>
    </div>
  );
};
