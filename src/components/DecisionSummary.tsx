import React from 'react';
import { ScoredProduct, Currency, DecisionReasoning, ExtractedRequirements } from '../types';
import { formatPrice } from '../utils/currency';
import { 
  Award, 
  Sparkles, 
  Check, 
  AlertCircle, 
  Scale, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  ShoppingBag,
  ExternalLink,
  ThumbsUp,
  AlertTriangle
} from 'lucide-react';

interface DecisionSummaryProps {
  topPick?: ScoredProduct;
  runnerUp?: ScoredProduct;
  decisionReasoning?: DecisionReasoning;
  currency: Currency;
  requirements: ExtractedRequirements;
  onOpenDetails: (product: ScoredProduct) => void;
  onSelectForCompare: (productId: string) => void;
}

export const DecisionSummary: React.FC<DecisionSummaryProps> = ({
  topPick,
  runnerUp,
  decisionReasoning,
  currency,
  requirements,
  onOpenDetails,
  onSelectForCompare,
}) => {
  if (!topPick) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto shadow-2xs">
          <Award className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-neutral-900">No recommendation available yet</h3>
        <p className="text-xs text-neutral-500 max-w-sm mx-auto">
          Start a search or describe your target device in the AI Chat view to generate an explainable recommendation.
        </p>
      </div>
    );
  }

  const { product, scoreBreakdown } = topPick;
  const isPassed = scoreBreakdown.hardConstraintMatch;
  const dataConfidence = scoreBreakdown.dataConfidence;

  return (
    <div className="space-y-6">
      {/* Top Banner: Clear AI Decision Verdict */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-800/40 relative overflow-hidden">
        {/* Background decorative flare */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <span className="flex items-center space-x-1.5 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-amber-400 text-neutral-950 shadow-xs">
                <Award className="w-4 h-4" />
                <span>#1 Ranked Decision</span>
              </span>
              <span className="text-xs font-semibold text-indigo-300">
                {product.category?.toUpperCase()}
              </span>
            </div>

            {/* Score & Confidence */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-white/10 border border-white/10 text-xs font-bold text-white">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Overall Score: {scoreBreakdown.totalScore}/100</span>
              </div>
              {dataConfidence && (
                <div className="hidden sm:flex items-center space-x-1 px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-xs font-semibold text-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{dataConfidence.label}</span>
                </div>
              )}
            </div>
          </div>

          {/* Product Hero in Decision View */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
            <div className="md:col-span-4 rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 aspect-video md:aspect-square flex items-center justify-center p-2">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="md:col-span-8 space-y-3">
              <div className="space-y-1">
                <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">
                  {product.brand}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {product.name}
                </h2>
                <p className="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">
                  {product.tagline || product.description}
                </p>
              </div>

              {/* Price & Stock */}
              <div className="flex items-baseline space-x-3 pt-2">
                <span className="text-2xl sm:text-3xl font-black text-white">
                  {formatPrice(product.priceUSD, currency)}
                </span>
                {product.originalPriceUSD && (
                  <span className="text-sm text-indigo-300/60 line-through">
                    {formatPrice(product.originalPriceUSD, currency)}
                  </span>
                )}
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-semibold">
                  Verified In Stock
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => onOpenDetails(topPick)}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-100 text-neutral-950 font-bold text-xs shadow-md transition-all flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>Inspect Full Spec Sheet</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
                {runnerUp && (
                  <button
                    onClick={() => onSelectForCompare(product.id)}
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>Compare with #2 Pick</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Structured Decision Reasoning & Trade-Offs Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Why This Wins Card */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-neutral-900 border-b border-neutral-100 pb-3">
            <ThumbsUp className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-sm sm:text-base">Why This Model Wins for You</h3>
          </div>

          <ul className="space-y-2.5 text-xs text-neutral-700">
            {decisionReasoning?.whyThisWins && decisionReasoning.whyThisWins.length > 0 ? (
              decisionReasoning.whyThisWins.map((point, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))
            ) : (
              scoreBreakdown.reasons.map((r, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{r}</span>
                </li>
              ))
            )}
          </ul>

          {/* Key Passed Hard Constraints */}
          <div className="pt-3 border-t border-neutral-100">
            <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block mb-2">
              Verified Constraint Checklist
            </span>
            <div className="grid grid-cols-1 gap-1.5 text-xs">
              {scoreBreakdown.passedConstraints.slice(0, 4).map((pc, i) => (
                <div key={i} className="flex items-center space-x-1.5 text-emerald-800 bg-emerald-50/60 px-2.5 py-1 rounded-lg border border-emerald-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span className="truncate">{pc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trade-Offs & Honest Limitations Card */}
        <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 text-neutral-900 border-b border-neutral-100 pb-3">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-sm sm:text-base">Acknowledged Trade-Offs</h3>
          </div>

          <div className="space-y-3">
            <p className="text-xs text-neutral-500 leading-relaxed">
              Every device optimizes for specific strengths. Here are the realistic compromises you should be aware of:
            </p>

            <ul className="space-y-2 text-xs text-neutral-700">
              {decisionReasoning?.tradeOffsAccepted && decisionReasoning.tradeOffsAccepted.length > 0 ? (
                decisionReasoning.tradeOffsAccepted.map((to, i) => (
                  <li key={i} className="flex items-start space-x-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200/80">
                    <span className="text-amber-500 font-bold">•</span>
                    <span className="leading-relaxed">{to}</span>
                  </li>
                ))
              ) : product.cons && product.cons.length > 0 ? (
                product.cons.map((con, i) => (
                  <li key={i} className="flex items-start space-x-2 p-2 rounded-xl bg-neutral-50 border border-neutral-200/80">
                    <span className="text-amber-500 font-bold">•</span>
                    <span className="leading-relaxed">{con}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs italic text-neutral-400">No critical trade-offs identified.</li>
              )}
            </ul>
          </div>

          {/* Pre-Purchase Checklist */}
          {decisionReasoning?.prePurchaseChecklist && (
            <div className="pt-3 border-t border-neutral-100">
              <span className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider block mb-2">
                Pre-Purchase Verification Tips
              </span>
              <ul className="space-y-1 text-xs text-neutral-600">
                {decisionReasoning.prePurchaseChecklist.map((item, i) => (
                  <li key={i} className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Runner Up Comparison Card (If Available) */}
      {runnerUp && (
        <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-6 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-neutral-200 text-neutral-800">
                Rank #2 (Runner-Up)
              </span>
              <h4 className="font-bold text-neutral-900 text-sm">{runnerUp.product.name}</h4>
            </div>
            <span className="text-xs font-bold text-neutral-900">
              {formatPrice(runnerUp.product.priceUSD, currency)}
            </span>
          </div>

          <p className="text-xs text-neutral-600 leading-relaxed">
            {decisionReasoning?.runnerUpDifferentiator ||
              `A solid alternative with a match score of ${runnerUp.scoreBreakdown.totalScore}/100. Choose this if you prefer ${runnerUp.product.brand}'s ecosystem or specific hardware profile.`}
          </p>

          <div className="pt-1 flex justify-end">
            <button
              onClick={() => onSelectForCompare(runnerUp.product.id)}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1 cursor-pointer"
            >
              <span>Launch Detailed Head-to-Head Comparison</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
