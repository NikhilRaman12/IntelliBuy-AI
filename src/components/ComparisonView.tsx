import React, { useState, useEffect } from 'react';
import { ScoredProduct, Currency, ExtractedRequirements } from '../types';
import { formatPrice } from '../utils/currency';
import { Scale, Check, X, Award, Info, Trash2, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface ComparisonViewProps {
  comparedProducts: ScoredProduct[];
  onRemoveFromCompare: (productId: string) => void;
  currency: Currency;
  requirements: ExtractedRequirements;
  onOpenDetails: (product: ScoredProduct) => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  comparedProducts,
  onRemoveFromCompare,
  currency,
  requirements,
  onOpenDetails,
}) => {
  const [tradeOffSynthesis, setTradeOffSynthesis] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    if (comparedProducts.length >= 2) {
      setIsAnalyzing(true);
      fetch('/api/analyze-tradeoffs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productIds: comparedProducts.map((p) => p.product.id),
          requirements,
        }),
      })
        .then((res) => res.json())
        .then((data) => {
          setTradeOffSynthesis(data);
          setIsAnalyzing(false);
        })
        .catch((err) => {
          console.warn('Tradeoff analysis fetch failed:', err);
          setIsAnalyzing(false);
        });
    } else {
      setTradeOffSynthesis(null);
    }
  }, [comparedProducts, requirements]);

  if (comparedProducts.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto shadow-2xs">
          <Scale className="w-7 h-7" />
        </div>
        <div className="max-w-md mx-auto space-y-1">
          <h3 className="text-lg font-bold text-neutral-900">No products selected for comparison</h3>
          <p className="text-sm text-neutral-500">
            Check the "Compare" box on any product card in the Catalog or Chat view to see a detailed side-by-side spec delta and trade-off synthesis.
          </p>
        </div>
      </div>
    );
  }

  // Extract all unique spec keys across compared products
  const allSpecNames = Array.from(
    new Set(comparedProducts.flatMap((p) => p.product.specList.map((s) => s.name)))
  );

  return (
    <div className="space-y-6">
      {/* Header with AI Trade-off Synthesis */}
      <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold">Side-by-Side Trade-off Analysis</h2>
          </div>
          <span className="text-xs bg-white/10 px-3 py-1 rounded-full text-indigo-200 border border-white/10 font-medium">
            Comparing {comparedProducts.length} Models
          </span>
        </div>

        {isAnalyzing ? (
          <div className="flex items-center space-x-2 text-indigo-200 text-sm py-2">
            <Sparkles className="w-4 h-4 animate-spin text-indigo-400" />
            <span>Generating comparative decision matrix...</span>
          </div>
        ) : tradeOffSynthesis ? (
          <div className="space-y-3 pt-1">
            <p className="text-sm text-indigo-100/90 leading-relaxed">
              {tradeOffSynthesis.summary}
            </p>

            {tradeOffSynthesis.winnerVerdict && (
              <div className="p-3 bg-white/10 rounded-xl border border-white/10 text-xs flex items-start space-x-2 text-white">
                <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-amber-300">Decision Recommendation: </span>
                  <span>{tradeOffSynthesis.winnerVerdict}</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-sm text-indigo-200">
            Select at least 2 products to trigger real-time AI trade-off evaluation.
          </p>
        )}
      </div>

      {/* Side-by-Side Product Cards Grid */}
      <div className="overflow-x-auto pb-4">
        <div className="grid grid-flow-col auto-cols-[minmax(280px,1fr)] gap-4">
          {comparedProducts.map((sp) => {
            const { product, scoreBreakdown, rank } = sp;
            const isTop = sp.isTopRecommendation;

            return (
              <div
                key={product.id}
                className={`bg-white rounded-2xl border flex flex-col justify-between overflow-hidden shadow-xs ${
                  isTop ? 'border-indigo-500 ring-2 ring-indigo-500/20' : 'border-neutral-200'
                }`}
              >
                {/* Header & Remove Button */}
                <div className="p-4 border-b border-neutral-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-800">
                      Rank #{rank}
                    </span>
                    {isTop && (
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-600 text-white">
                        Top Pick
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => onRemoveFromCompare(product.id)}
                    className="p-1 rounded-lg text-neutral-400 hover:text-rose-600 hover:bg-rose-50 transition-all"
                    title="Remove from comparison"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Product Image & Title */}
                <div className="p-4 text-center space-y-3">
                  <div className="w-32 h-32 rounded-xl bg-neutral-100 mx-auto overflow-hidden border border-neutral-200">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 
                      onClick={() => onOpenDetails(sp)}
                      className="font-bold text-neutral-900 text-sm hover:text-indigo-600 cursor-pointer line-clamp-2"
                    >
                      {product.name}
                    </h4>
                    <span className="text-xs text-neutral-500">{product.brand}</span>
                  </div>

                  {/* Price */}
                  <div className="text-lg font-extrabold text-neutral-900">
                    {formatPrice(product.priceUSD, currency)}
                  </div>

                  {/* AI Score */}
                  <div className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-bold">
                    <Sparkles className="w-3 h-3 text-indigo-600" />
                    <span>Score: {scoreBreakdown.totalScore}/100</span>
                  </div>
                </div>

                {/* Spec Highlights Table */}
                <div className="p-4 bg-neutral-50/70 border-t border-neutral-100 text-xs space-y-2">
                  <span className="font-semibold text-neutral-700 block uppercase tracking-wider text-[10px]">
                    Key Specifications
                  </span>
                  {product.specList.slice(0, 5).map((spec, i) => (
                    <div key={i} className="flex justify-between py-1 border-b border-neutral-200/60 last:border-0">
                      <span className="text-neutral-500">{spec.name}</span>
                      <span className="font-semibold text-neutral-900 text-right max-w-[55%] truncate">{spec.value}</span>
                    </div>
                  ))}
                </div>

                {/* Pros & Cons */}
                <div className="p-4 border-t border-neutral-100 text-xs space-y-3">
                  <div>
                    <span className="font-semibold text-emerald-800 block text-[11px] mb-1">
                      Primary Strengths:
                    </span>
                    <ul className="space-y-1 text-neutral-700">
                      {product.pros.slice(0, 2).map((pro, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {product.cons.length > 0 && (
                    <div>
                      <span className="font-semibold text-neutral-600 block text-[11px] mb-1">
                        Trade-Offs to Note:
                      </span>
                      <ul className="space-y-1 text-neutral-500">
                        {product.cons.slice(0, 2).map((con, i) => (
                          <li key={i} className="flex items-start space-x-1.5">
                            <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                            <span className="line-clamp-2">{con}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Footer Action */}
                <div className="p-4 border-t border-neutral-100 bg-white">
                  <button
                    onClick={() => onOpenDetails(sp)}
                    className="w-full py-2 rounded-xl bg-neutral-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-all shadow-2xs cursor-pointer"
                  >
                    View Full Specifications
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decision Trade-off Guide Table */}
      {tradeOffSynthesis?.tradeOffMatrix && (
        <div className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs p-5 space-y-3">
          <h3 className="font-bold text-neutral-900 text-sm">
            Quick Persona-Based Buying Matrix
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {tradeOffSynthesis.tradeOffMatrix.map((item: any, i: number) => (
              <div key={i} className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200 text-xs space-y-1.5">
                <span className="font-bold text-indigo-900 text-sm block">{item.productName}</span>
                <p className="text-neutral-700">
                  <strong className="text-emerald-700">Choose this if:</strong> {item.bestIfYouValue}
                </p>
                <p className="text-neutral-500">
                  <strong className="text-neutral-700">Trade-off accepted:</strong> {item.tradeOffAccepted}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
