import React, { useState, useMemo } from 'react';
import { ScoredProduct, Currency, ExtractedRequirements, ConstraintRelaxationOption } from '../types';
import { ProductCard } from './ProductCard';
import { RelaxConstraintBanner } from './RelaxConstraintBanner';
import { generateConstraintRelaxationOptions } from '../utils/scoring';
import { MOCK_PRODUCTS } from '../data/mockProducts';
import { ArrowUpDown, Filter, Search, CheckCircle, AlertTriangle, Sparkles, SlidersHorizontal, RefreshCw } from 'lucide-react';

interface ProductListProps {
  scoredProducts: ScoredProduct[];
  currency: Currency;
  comparedIds: string[];
  onToggleCompare: (productId: string) => void;
  onOpenDetails: (product: ScoredProduct) => void;
  requirements: ExtractedRequirements;
  onResetFilters: () => void;
  onApplyRelaxation?: (option: ConstraintRelaxationOption) => void;
}

type SortOption = 'score' | 'priceAsc' | 'priceDesc' | 'rating' | 'value';

export const ProductList: React.FC<ProductListProps> = ({
  scoredProducts,
  currency,
  comparedIds,
  onToggleCompare,
  onOpenDetails,
  requirements,
  onResetFilters,
  onApplyRelaxation,
}) => {
  const [sortOption, setSortOption] = useState<SortOption>('score');
  const [compliantOnly, setCompliantOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const compliantCount = useMemo(() => {
    return scoredProducts.filter((p) => p.scoreBreakdown.hardConstraintMatch).length;
  }, [scoredProducts]);

  const relaxationOptions = useMemo(() => {
    if (compliantCount === 0 || compliantCount <= 1) {
      return generateConstraintRelaxationOptions(MOCK_PRODUCTS, requirements);
    }
    return [];
  }, [compliantCount, requirements]);

  const filteredAndSorted = useMemo(() => {
    let list = [...scoredProducts];

    // Filter by hard constraint compliance
    if (compliantOnly) {
      list = list.filter((p) => p.scoreBreakdown.hardConstraintMatch);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (p) =>
          p.product.name.toLowerCase().includes(q) ||
          p.product.brand.toLowerCase().includes(q) ||
          p.product.tagline?.toLowerCase().includes(q) ||
          p.product.pros?.some((pro) => pro.toLowerCase().includes(q))
      );
    }

    // Sort
    list.sort((a, b) => {
      if (sortOption === 'score') {
        if (a.scoreBreakdown.hardConstraintMatch !== b.scoreBreakdown.hardConstraintMatch) {
          return a.scoreBreakdown.hardConstraintMatch ? -1 : 1;
        }
        return b.scoreBreakdown.totalScore - a.scoreBreakdown.totalScore;
      }
      if (sortOption === 'priceAsc') return a.product.priceUSD - b.product.priceUSD;
      if (sortOption === 'priceDesc') return b.product.priceUSD - a.product.priceUSD;
      if (sortOption === 'rating') return b.product.rating - a.product.rating;
      if (sortOption === 'value') return (b.scoreBreakdown.scores.valueScore || 0) - (a.scoreBreakdown.scores.valueScore || 0);
      return 0;
    });

    return list;
  }, [scoredProducts, compliantOnly, searchTerm, sortOption]);

  const nonCompliantCount = scoredProducts.length - compliantCount;

  return (
    <div className="space-y-5">
      {/* Controls Bar: Sort, Search & Compliance Filter */}
      <div className="bg-white rounded-2xl border border-neutral-200 p-4 shadow-xs flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter models or specs..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-neutral-50 border border-neutral-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
          />
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-end">
          {/* Strict Compliance Toggle */}
          <button
            onClick={() => setCompliantOnly(!compliantOnly)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center space-x-1.5 cursor-pointer ${
              compliantOnly
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-2xs'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>Passed Hard Constraints ({compliantCount})</span>
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center space-x-1.5 text-xs text-neutral-600 bg-neutral-50 px-3 py-1.5 rounded-xl border border-neutral-200">
            <ArrowUpDown className="w-3.5 h-3.5 text-neutral-500" />
            <span className="font-medium text-neutral-500">Sort:</span>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="bg-transparent font-semibold text-neutral-900 focus:outline-none cursor-pointer"
            >
              <option value="score">AI Match Score</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
              <option value="rating">Highest User Rating</option>
              <option value="value">Value for Money</option>
            </select>
          </div>
        </div>
      </div>

      {/* Relax Constraint Banner when zero or few products pass */}
      {relaxationOptions.length > 0 && onApplyRelaxation && (
        <RelaxConstraintBanner
          relaxationOptions={relaxationOptions}
          onApplyRelaxation={onApplyRelaxation}
          currency={currency}
          requirements={requirements}
        />
      )}

      {/* Non-compliant Notice if showing all models */}
      {!compliantOnly && nonCompliantCount > 0 && compliantCount > 0 && (
        <div className="p-3.5 bg-neutral-50 border border-neutral-200 rounded-2xl flex items-center justify-between text-xs text-neutral-600">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
            <span>
              Showing {scoredProducts.length} models in category: <strong>{compliantCount} pass 100% of hard constraints</strong>, {nonCompliantCount} are close alternatives.
            </span>
          </div>
          <button
            onClick={() => setCompliantOnly(true)}
            className="text-indigo-600 font-semibold hover:underline cursor-pointer ml-2"
          >
            Show Only 100% Compliant
          </button>
        </div>
      )}

      {/* Products Grid */}
      {filteredAndSorted.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto shadow-2xs">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-base font-bold text-neutral-900">No models match all active filters</h3>
            <p className="text-neutral-500 text-xs">
              No {requirements.category || 'product'} in stock meets your exact combination of search terms and hard constraints.
            </p>
          </div>
          <div className="flex justify-center space-x-3 pt-2">
            {compliantOnly && (
              <button
                onClick={() => setCompliantOnly(false)}
                className="px-4 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-xl text-xs font-semibold transition-all cursor-pointer"
              >
                View Close Alternatives
              </button>
            )}
            <button
              onClick={onResetFilters}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-xs"
            >
              Reset Filters & Constraints
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAndSorted.map((sp) => (
            <ProductCard
              key={sp.product.id}
              scoredProduct={sp}
              currency={currency}
              isSelectedForCompare={comparedIds.includes(sp.product.id)}
              onToggleCompare={onToggleCompare}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </div>
      )}
    </div>
  );
};
