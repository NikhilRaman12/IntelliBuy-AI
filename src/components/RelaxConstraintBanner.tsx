import React from 'react';
import { ConstraintRelaxationOption, ExtractedRequirements, Currency } from '../types';
import { Sparkles, AlertCircle, ArrowRight, CheckCircle2, Sliders } from 'lucide-react';

interface RelaxConstraintBannerProps {
  relaxationOptions: ConstraintRelaxationOption[];
  onApplyRelaxation: (option: ConstraintRelaxationOption) => void;
  currency: Currency;
  requirements: ExtractedRequirements;
}

export const RelaxConstraintBanner: React.FC<RelaxConstraintBannerProps> = ({
  relaxationOptions,
  onApplyRelaxation,
  currency,
  requirements,
}) => {
  if (!relaxationOptions || relaxationOptions.length === 0) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-amber-500/10 via-amber-50 to-orange-50/50 border border-amber-300/80 rounded-2xl p-5 shadow-xs space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-950">
              No products satisfy 100% of your strict constraints
            </h3>
            <p className="text-xs text-amber-800/90 mt-0.5 leading-relaxed">
              Your hard constraints (e.g. {requirements.hardConstraints.maxBudget ? `budget under ${requirements.currency === 'INR' ? '₹' : '$'}${requirements.hardConstraints.maxBudget.toLocaleString()}` : ''} {requirements.hardConstraints.minRAM_GB ? `with ${requirements.hardConstraints.minRAM_GB}GB RAM` : ''}) are slightly too restrictive for available stock. Click a suggested relaxation below to instantly unlock matching recommendations:
            </p>
          </div>
        </div>
      </div>

      {/* Actionable Relaxation Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
        {relaxationOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onApplyRelaxation(opt)}
            className="text-left p-3 rounded-xl bg-white hover:bg-amber-500 hover:text-white border border-amber-200 text-neutral-800 transition-all duration-150 group shadow-2xs cursor-pointer flex flex-col justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs group-hover:text-white text-neutral-900 flex items-center space-x-1.5">
                  <Sliders className="w-3.5 h-3.5 text-amber-600 group-hover:text-white" />
                  <span>{opt.title}</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 group-hover:bg-white/20 text-amber-800 group-hover:text-white">
                  +{opt.unlockedProductsCount} Match{opt.unlockedProductsCount > 1 ? 'es' : ''}
                </span>
              </div>
              <p className="text-[11px] text-neutral-500 group-hover:text-amber-100">
                {opt.impactDescription}
              </p>
            </div>

            <div className="pt-2 flex items-center space-x-1 text-[11px] font-semibold text-amber-700 group-hover:text-white">
              <span>{opt.actionText}</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
