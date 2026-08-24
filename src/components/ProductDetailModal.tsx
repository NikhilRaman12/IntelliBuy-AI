import React from 'react';
import { ScoredProduct, Currency } from '../types';
import { formatPrice } from '../utils/currency';
import { 
  X, 
  Star, 
  ShieldCheck, 
  Check, 
  Info, 
  Sparkles, 
  Award, 
  Scale, 
  CheckCircle2,
  Calendar,
  Truck,
  AlertTriangle
} from 'lucide-react';

interface ProductDetailModalProps {
  scoredProduct: ScoredProduct | null;
  onClose: () => void;
  currency: Currency;
  isSelectedForCompare: boolean;
  onToggleCompare: (productId: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  scoredProduct,
  onClose,
  currency,
  isSelectedForCompare,
  onToggleCompare,
}) => {
  if (!scoredProduct) return null;

  const { product, scoreBreakdown, rank, isTopRecommendation } = scoredProduct;
  const dataConfidence = scoreBreakdown.dataConfidence;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
          <div className="flex items-center space-x-2">
            {isTopRecommendation ? (
              <span className="flex items-center space-x-1 text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-600 text-white">
                <Award className="w-3.5 h-3.5" />
                <span>#1 Top Recommendation</span>
              </span>
            ) : (
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-neutral-200 text-neutral-800">
                Rank #{rank}
              </span>
            )}
            <span className="text-xs font-semibold text-neutral-500 uppercase">
              {product.category || 'Product'}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-neutral-900 hover:bg-neutral-200/60 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Main Info Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
            <div className="sm:col-span-1 rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="sm:col-span-2 space-y-3">
              <h2 className="text-xl sm:text-2xl font-black text-neutral-900 leading-tight">
                {product.name}
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                {product.description || <span className="italic text-neutral-400">Description unverified</span>}
              </p>

              {/* Price & Rating */}
              <div className="flex items-baseline space-x-3 pt-1">
                <span className="text-2xl font-black text-neutral-900">
                  {product.priceUSD ? formatPrice(product.priceUSD, currency) : <span className="italic text-neutral-400">Not verified</span>}
                </span>
                {product.originalPriceUSD && (
                  <span className="text-sm text-neutral-400 line-through">
                    {formatPrice(product.originalPriceUSD, currency)}
                  </span>
                )}
                <div className="flex items-center space-x-1 text-xs text-neutral-600">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span className="font-bold text-neutral-900">{product.rating}</span>
                  <span className="text-neutral-400">({product.reviewCount.toLocaleString()} verified reviews)</span>
                </div>
              </div>

              {/* Badges & Trust Signals */}
              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
                  <Truck className="w-3.5 h-3.5" />
                  <span>Ships in {product.shippingDays ? `${product.shippingDays} business days` : 'Not verified'}</span>
                </span>
                <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{product.warrantyYears ? `${product.warrantyYears} Year Official Warranty` : 'Not verified'}</span>
                </span>
                {dataConfidence && (
                  <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-purple-50 text-purple-800 border border-purple-200 font-medium">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{dataConfidence.label}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Benchmark Score Breakdown */}
          {product.benchmarks && Object.keys(product.benchmarks).length > 0 ? (
            <div className="bg-neutral-50 rounded-2xl p-5 border border-neutral-200 space-y-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  Hardware & Workload Benchmark Ratings
                </h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(product.benchmarks).map(([key, val]) => (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-neutral-700">
                      <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-bold text-neutral-900">{val}/100</span>
                    </div>
                    <div className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 text-xs text-neutral-500 italic">
              Benchmark metrics: Not verified for this model
            </div>
          )}

          {/* Full Specifications Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">
              Verified Technical Specifications
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {product.specList && product.specList.length > 0 ? (
                product.specList.map((spec, i) => (
                  <div key={i} className="p-3 bg-neutral-50 rounded-xl border border-neutral-200/80 flex justify-between">
                    <span className="text-neutral-500 font-medium">{spec.name}</span>
                    <span className="font-bold text-neutral-900 text-right max-w-[60%] truncate">
                      {spec.value || <span className="italic text-neutral-400 font-normal">Not verified</span>}
                    </span>
                  </div>
                ))
              ) : (
                <div className="col-span-2 italic text-neutral-400 p-3 bg-neutral-50 rounded-xl">
                  Technical specifications not verified
                </div>
              )}
            </div>
          </div>

          {/* Pros & Cons Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-200/80 space-y-2">
              <h5 className="font-bold text-xs text-emerald-900 flex items-center space-x-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Key Strengths & Advantages</span>
              </h5>
              <ul className="space-y-1.5 text-xs text-emerald-950">
                {product.pros && product.pros.length > 0 ? (
                  product.pros.map((p, i) => (
                    <li key={i} className="flex items-start space-x-1.5">
                      <span className="text-emerald-500 mt-0.5">•</span>
                      <span>{p}</span>
                    </li>
                  ))
                ) : (
                  <li className="italic text-neutral-400">Not verified</li>
                )}
              </ul>
            </div>

            <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200/80 space-y-2">
              <h5 className="font-bold text-xs text-amber-900 flex items-center space-x-1.5">
                <Info className="w-4 h-4 text-amber-600" />
                <span>Trade-Offs & Limitations</span>
              </h5>
              <ul className="space-y-1.5 text-xs text-amber-950">
                {product.cons && product.cons.length > 0 ? (
                  product.cons.map((c, i) => (
                    <li key={i} className="flex items-start space-x-1.5">
                      <span className="text-amber-500 mt-0.5">•</span>
                      <span>{c}</span>
                    </li>
                  ))
                ) : (
                  <li className="italic text-neutral-400">None disclosed</li>
                )}
              </ul>
            </div>
          </div>

          {/* Verified Purchaser Reviews */}
          {product.verifiedReviews && product.verifiedReviews.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                Verified Customer Experiences
              </h4>
              <div className="space-y-2.5">
                {product.verifiedReviews.map((rev, i) => (
                  <div key={i} className="p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-neutral-900">{rev.author}</span>
                      <span className="text-[10px] text-neutral-400">{rev.date}</span>
                    </div>
                    <p className="text-neutral-700 italic">"{rev.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-5 border-t border-neutral-100 bg-neutral-50/60 flex items-center justify-between">
          <label className="flex items-center space-x-2 text-xs font-semibold text-neutral-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isSelectedForCompare}
              onChange={() => onToggleCompare(product.id)}
              className="rounded border-neutral-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
            />
            <span className="flex items-center space-x-1">
              <Scale className="w-3.5 h-3.5 text-neutral-500" />
              <span>Select for side-by-side comparison</span>
            </span>
          </label>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
