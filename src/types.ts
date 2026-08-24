export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rateToUSD: number; // multiplier from USD to this currency
  format: (amount: number) => string;
}

export type ProductCategory = 
  | 'laptops' 
  | 'smartphones' 
  | 'audio' 
  | 'monitors' 
  | 'keyboards' 
  | 'smartwatches' 
  | 'tablets' 
  | 'cameras';

export interface ProductSpec {
  name: string;
  value: string | number;
  highlight?: boolean;
}

export interface VerifiedReviewQuote {
  author: string;
  sentiment: 'positive' | 'critical' | 'neutral';
  text: string;
  verifiedPurchase: boolean;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  priceUSD: number;
  originalPriceUSD?: number;
  rating: number; // 0 to 5
  reviewCount: number;
  image: string;
  tagline: string;
  description: string;
  specs: Record<string, string | number | boolean>;
  specList: ProductSpec[];
  pros: string[];
  cons: string[];
  bestFor: string[];
  notIdealFor: string[];
  inStock: boolean;
  shippingDays: number;
  warrantyYears: number;
  verifiedReviews: VerifiedReviewQuote[];
  benchmarks?: Record<string, number>; // normalized 0-100 scores
  ecosystem?: ('Apple' | 'Windows' | 'Android' | 'Linux' | 'Google' | 'Samsung' | 'Cross-platform' | string)[];
}

export interface HardConstraints {
  maxBudget?: number;
  minBudget?: number;
  category?: ProductCategory;
  requiredBrands?: string[];
  excludedBrands?: string[];
  minRAM_GB?: number;
  minStorage_GB?: number;
  requiredFeatures?: string[]; // e.g., 'Active Noise Cancellation', 'OLED', 'Dedicated GPU', 'Hot-swappable'
  minBatteryHours?: number;
  operatingSystem?: string;
  minRating?: number;
  inStockOnly?: boolean;
}

export interface SoftPreferences {
  preferredBrands?: string[];
  weightPriority?: 'low' | 'medium' | 'high'; // portability
  aesthetic?: 'minimalist' | 'gamer' | 'professional' | 'rugged';
  colorPreference?: string;
  preferredEcosystem?: string;
  primaryUseCase?: string;
  secondaryUseCase?: string;
  valuePriority?: number; // 1-5 scale (budget-conscious vs performance-focused)
}

export interface ExtractedRequirements {
  rawQuery: string;
  category?: ProductCategory;
  currency: Currency;
  hardConstraints: HardConstraints;
  softPreferences: SoftPreferences;
  useCaseDescription: string;
  intentSummary: string;
  missingRequirements: string[];
  hasConflicts: boolean;
  conflictDescription?: string;
}

export interface ScoreBreakdown {
  totalScore: number; // 0 - 100
  hardConstraintMatch: boolean;
  failedConstraints: string[];
  passedConstraints: string[];
  dataConfidence: {
    score: number; // 0 - 100 percentage
    label: string; // e.g. "High (1,420 Verified Reviews + Lab Specs)"
    isVerified: boolean;
    verificationSources: string[];
  };
  scores: {
    constraintScore: number; // max 30
    useCaseFitScore: number; // max 25
    valueScore: number; // max 20
    sentimentScore: number; // max 15
    ecosystemScore: number; // max 10
  };
  reasons: string[];
  tradeOffNotes: string[];
}

export interface ConstraintRelaxationOption {
  id: string;
  constraintType: 'budget' | 'ram' | 'storage' | 'feature' | 'brand' | 'inStock';
  title: string;
  actionText: string;
  impactDescription: string;
  unlockedProductsCount: number;
  applyRelaxation: (current: ExtractedRequirements) => ExtractedRequirements;
}

export interface ScoredProduct {
  product: Product;
  scoreBreakdown: ScoreBreakdown;
  rank: number;
  isTopRecommendation?: boolean;
}

export interface ClarificationQuestion {
  id: string;
  question: string;
  context: string;
  options: {
    label: string;
    value: string;
    impact: string; // explanation of what choosing this does
  }[];
}

export interface DecisionReasoning {
  topPickId: string;
  verdictTitle: string;
  whyThisWinsSummary: string;
  keyAdvantages: string[];
  keyTradeOffsAcknowledged: string[];
  runnerUpId?: string;
  runnerUpComparison?: string;
  budgetAlternativeId?: string;
  budgetAlternativeReason?: string;
  verdictChecklist: {
    item: string;
    status: 'pass' | 'warning' | 'info';
    detail: string;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent' | 'system';
  timestamp: string;
  text: string;
  extractedRequirements?: ExtractedRequirements;
  clarifications?: ClarificationQuestion[];
  suggestedActionChips?: string[];
  decisionReasoning?: DecisionReasoning;
  isStreaming?: boolean;
}

export type ActiveTab = 'chat' | 'catalog' | 'compare' | 'decision';
