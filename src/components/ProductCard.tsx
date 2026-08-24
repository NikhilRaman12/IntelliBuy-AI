import React, { useState } from 'react';
import { ScoredProduct, Currency } from '../types';
import { formatPrice } from '../utils/currency';
import { 
  Check, 
  X, 
  Star, 
  Scale, 
  Info, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  AlertTriangle,
  Award,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

interface ProductCardProps {
  scoredProduct: ScoredProduct;
  currency: Currency;
  isSelectedForCompare: boolean;
  onToggleCompare: (productId: string) => void;
  onOpenDetails: (product: ScoredProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  scoredProduct,
  currency,
  isSelectedForCompare,
  onToggleCompare,
  onOpenDetails,
}) => {
  const { product, scoreBreakdown, rank, isTopRecommendation } = scoredProduct;
  const [showScoreDetails, setShowScoreDetails] = useState(false);

  const isHardConstraintPassed = scoreBreakdown.hardConstraintMatch;
  const totalScore = scoreBreakdown.totalScore;
  const dataConfidence = scoreBreakdown.dataConfidence;

  // Score color badge
  const scoreColor = isHardConstraintPassed
    ? totalScore >= 90
      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
      : totalScore >= 80
      ? 'bg-blue-50 text-blue-800 border-blue-300'
      : 'bg-amber-50 text-amber-800 border-amber-300'
    : 'bg-rose-50 text-rose-800 border-rose-300';

  const discountPercent = product.originalPriceUSD
    ? Math.round(((product.originalPriceUSD - product.priceUSD) / product.originalPriceUSD) * 100)
    : 0;

  return (
    <div
      id={`product-card-${product.id}`}
      className={`group relative bg-white rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
        isTopRecommendation
          ? 'border-indigo-500 shadow-md ring-2 ring-indigo-500/20'
          : isHardConstraintPassed
          ? 'border-neutral-200/90 shadow-xs hover:shadow-md hover:border-neutral-300'
          : 'border-rose-200 bg-rose-50/15 opacity-85'
      }`}
    >
      {/* Top Badges: Rank & Match Score */}
      <div className="p-5 pb-0">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2">
            {isTopRecommendation ? (
              <span className="flex items-center space-x-1 text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xs">
                <Award className="w-3.5 h-3.5" />
                <span>#1 Top Decision Pick</span>
              </span>
            ) : (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200">
                Rank #{rank}
              </span>
            )}

            <span className="text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
              {product.brand}
            </span>
          </div>

          {/* AI Score Badge */}
          <div className="relative">
            <button
              onClick={() => setShowScoreDetails(!showScoreDetails)}
              id={`score-badge-${product.id}`}
              className={`flex items-center space-x-1 text-xs font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${scoreColor}`}
              title="Click to view explainable score breakdown and constraint check"
            >
              <Sparkles className="w-3 h-3" />
              <span>{totalScore}</span>
              <span className="text-[10px] opacity-70">/100</span>
              {showScoreDetails ? <ChevronUp className="w-3 h-3 ml-0.5" /> : <ChevronDown className="w-3 h-3 ml-0.5" />}
            </button>
          </div>
        </div>

        {/* Score Breakdown Dropdown Panel */}
        {showScoreDetails && (
          <div className="mb-4 p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs space-y-2.5 animate-in fade-in slide-in-from-top-1 duration-150">
            <div className="flex justify-between font-semibold text-neutral-800 border-b border-neutral-200 pb-1.5">
              <span>Scoring Dimension</span>
              <span>Weight & Score</span>
            </div>
            <div className="space-y-1.5 text-neutral-600">
              <div className="flex justify-between items-center">
                <span className="flex items-center space-x-1">
                  {isHardConstraintPassed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <X className="w-3.5 h-3.5 text-rose-600" />
                  )}
                  <span>Hard Constraint Compliance</span>
                </span>
                <span className="font-semibold text-neutral-900">{scoreBreakdown.scores.constraintScore}/30</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Use Case & Workload Match</span>
                <span className="font-semibold text-neutral-900">{scoreBreakdown.scores.useCaseFitScore}/25</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Price-to-Hardware Efficiency</span>
                <span className="font-semibold text-neutral-900">{scoreBreakdown.scores.valueScore}/20</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Verified User Sentiment</span>
                <span className="font-semibold text-neutral-900">{scoreBreakdown.scores.sentimentScore}/15</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Ecosystem & Usability</span>
                <span className="font-semibold text-neutral-900">{scoreBreakdown.scores.ecosystemScore}/10</span>
              </div>
            </div>

            {/* Data Confidence Indicator */}
            {dataConfidence && (
              <div className="pt-2 border-t border-neutral-200 flex items-center justify-between text-[11px]">
                <span className="text-neutral-500 font-medium flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Data Reliability:</span>
                </span>
                <span className="font-bold text-neutral-800">{dataConfidence.label}</span>
              </div>
            )}

            {scoreBreakdown.reasons.length > 0 && (
              <div className="pt-1.5 border-t border-neutral-200 text-[11px] text-emerald-700">
                <span className="font-semibold block mb-0.5">Verified Match Drivers:</span>
                <ul className="list-disc list-inside space-y-0.5">
                  {scoreBreakdown.reasons.slice(0, 2).map((r, i) => (
                    <li key={i} className="truncate">{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Constraint Failure Alert (if hard constraint failed) */}
        {!isHardConstraintPassed && (
          <div className="mb-3 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Fails Hard Constraints:</p>
              <ul className="list-disc list-inside text-[11px] text-rose-700 mt-0.5">
                {scoreBreakdown.failedConstraints.map((fc, i) => (
                  <li key={i}>{fc}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Product Media & Name */}
        <div className="flex space-x-4 mb-4">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl bg-neutral-100 overflow-hidden shrink-0 border border-neutral-200/80 relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            {discountPercent > 0 && (
              <span className="absolute top-1.5 left-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-600 text-white shadow-2xs">
                -{discountPercent}%
              </span>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 
              onClick={() => onOpenDetails(scoredProduct)}
              className="font-bold text-neutral-900 text-sm sm:text-base hover:text-indigo-600 cursor-pointer line-clamp-2 leading-snug"
            >
              {product.name}
            </h3>
            
            <p className="text-xs text-neutral-500 line-clamp-2 mt-1">
              {product.tagline || <span className="italic text-neutral-400">Not verified</span>}
            </p>

            {/* Price & Reviews */}
            <div className="mt-2 flex items-baseline space-x-2 flex-wrap">
              <span className="text-base sm:text-lg font-extrabold text-neutral-900">
                {product.priceUSD ? formatPrice(product.priceUSD, currency) : <span className="text-xs italic text-neutral-400">Price unverified</span>}
              </span>
              {product.originalPriceUSD && (
                <span className="text-xs text-neutral-400 line-through">
                  {formatPrice(product.originalPriceUSD, currency)}
                </span>
              )}
            </div>

            <div className="flex items-center space-x-1 text-xs text-neutral-600 mt-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              <span className="font-semibold text-neutral-900">{product.rating}</span>
              <span className="text-neutral-400">({product.reviewCount.toLocaleString()})</span>
              <span className="text-neutral-300">·</span>
              {product.inStock ? (
                <span className="text-emerald-600 font-medium">In Stock</span>
              ) : (
                <span className="text-rose-600 font-medium">Out of Stock</span>
              )}
            </div>
          </div>
        </div>

        {/* Highlight Spec Chips */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.specList && product.specList.length > 0 ? (
            product.specList.slice(0, 4).map((spec, i) => (
              <span
                key={i}
                className={`text-[11px] px-2 py-0.5 rounded-md border font-medium truncate max-w-full ${
                  spec.highlight
                    ? 'bg-indigo-50/80 text-indigo-700 border-indigo-200 font-semibold'
                    : 'bg-neutral-50 text-neutral-600 border-neutral-200'
                }`}
              >
                {spec.name}: <strong className="font-semibold">{spec.value || 'Not verified'}</strong>
              </span>
            ))
          ) : (
            <span className="text-xs italic text-neutral-400">Specs not verified</span>
          )}
        </div>

        {/* Pros & Cons Preview */}
        <div className="space-y-1 text-xs mb-3">
          {product.pros && product.pros.length > 0 ? (
            <div className="flex items-start space-x-1.5 text-emerald-800">
              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{product.pros[0]}</span>
            </div>
          ) : null}
          {product.cons && product.cons.length > 0 ? (
            <div className="flex items-start space-x-1.5 text-neutral-600">
              <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1 text-neutral-500">{product.cons[0]}</span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Card Actions Footer */}
      <div className="p-4 pt-3 border-t border-neutral-100 bg-neutral-50/60 rounded-b-2xl flex items-center justify-between">
        <label className="flex items-center space-x-2 text-xs font-medium text-neutral-700 cursor-pointer select-none">
          <input
            type="checkbox"
            id={`compare-checkbox-${product.id}`}
            checked={isSelectedForCompare}
            onChange={() => onToggleCompare(product.id)}
            className="rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4 cursor-pointer"
          />
          <span className="flex items-center space-x-1">
            <Scale className="w-3.5 h-3.5 text-neutral-500" />
            <span>Compare</span>
          </span>
        </label>

        <button
          onClick={() => onOpenDetails(scoredProduct)}
          id={`view-details-${product.id}`}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-800 hover:bg-neutral-100 hover:text-indigo-600 transition-all flex items-center space-x-1 shadow-2xs cursor-pointer"
        >
          <span>Deep Specs</span>
          <ExternalLink className="w-3 h-3 text-neutral-400" />
        </button>
      </div>
    </div>
  );
};
