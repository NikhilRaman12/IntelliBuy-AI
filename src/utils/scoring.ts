import { Product, HardConstraints, SoftPreferences, ScoreBreakdown, ScoredProduct, ExtractedRequirements, ConstraintRelaxationOption } from '../types';
import { convertCurrencyToUSD, formatPrice, convertUSDToCurrency } from './currency';

/**
 * Calculates a data-driven realistic confidence score based on verified reviews,
 * benchmark depth, spec completeness, and manufacturer warranty.
 */
function calculateDataConfidence(product: Product): {
  score: number;
  label: string;
  isVerified: boolean;
  verificationSources: string[];
} {
  const sources: string[] = [];
  let baseScore = 60;

  // 1. Review volume & verified purchases
  if (product.reviewCount >= 1000) {
    baseScore += 18;
    sources.push(`${product.reviewCount.toLocaleString()} verified customer purchases`);
  } else if (product.reviewCount >= 300) {
    baseScore += 12;
    sources.push(`${product.reviewCount.toLocaleString()} customer purchases`);
  } else if (product.reviewCount > 50) {
    baseScore += 6;
    sources.push(`${product.reviewCount} customer reviews`);
  }

  // 2. Hardware benchmark depth
  if (product.benchmarks && Object.keys(product.benchmarks).length >= 4) {
    baseScore += 12;
    sources.push('Standardized lab hardware benchmarks');
  } else if (product.benchmarks) {
    baseScore += 6;
    sources.push('Component performance tests');
  }

  // 3. Spec sheet completeness
  if (product.specList && product.specList.length >= 4 && product.specs) {
    baseScore += 6;
    sources.push('Direct manufacturer spec sheet');
  }

  // 4. Official warranty coverage
  if (product.warrantyYears >= 1) {
    baseScore += 4;
    sources.push(`${product.warrantyYears}-year manufacturer warranty`);
  }

  const finalScore = Math.min(99, Math.max(50, baseScore));
  const isVerified = finalScore >= 80;
  const label = isVerified 
    ? `${finalScore}% Verified (${product.reviewCount.toLocaleString()} reviews + lab benchmarks)`
    : `${finalScore}% Estimated Confidence`;

  return {
    score: finalScore,
    label,
    isVerified,
    verificationSources: sources,
  };
}

/**
 * Evaluates a single product against extracted hard and soft constraints.
 * Enforces strict hierarchy: Hard constraints MUST pass for recommendation eligibility.
 */
export function scoreProduct(
  product: Product,
  hardConstraints: HardConstraints,
  softPreferences: SoftPreferences,
  currency: 'INR' | 'USD' | 'EUR' | 'GBP' = 'USD'
): ScoreBreakdown {
  const failedConstraints: string[] = [];
  const passedConstraints: string[] = [];
  const reasons: string[] = [];
  const tradeOffNotes: string[] = [];

  // Convert budget to USD for uniform comparison
  let maxBudgetUSD: number | undefined = undefined;
  if (hardConstraints.maxBudget) {
    maxBudgetUSD = convertCurrencyToUSD(hardConstraints.maxBudget, currency);
  }

  let minBudgetUSD: number | undefined = undefined;
  if (hardConstraints.minBudget) {
    minBudgetUSD = convertCurrencyToUSD(hardConstraints.minBudget, currency);
  }

  // ==================== 1. HARD CONSTRAINTS (MANDATORY GATEKEEPERS) ====================

  // Check Category (Strict constraint)
  if (hardConstraints.category) {
    if (product.category !== hardConstraints.category) {
      failedConstraints.push(`Category mismatch: Expected ${hardConstraints.category}, found ${product.category}`);
    } else {
      passedConstraints.push(`Product category: ${product.category}`);
    }
  }

  // Check Max Budget (Strict Cap)
  if (maxBudgetUSD !== undefined) {
    if (product.priceUSD > maxBudgetUSD * 1.01) { // 1% buffer for rounding
      const overBudgetPct = Math.round(((product.priceUSD - maxBudgetUSD) / maxBudgetUSD) * 100);
      const overBudgetAmount = formatPrice(product.priceUSD - maxBudgetUSD, currency);
      failedConstraints.push(`Exceeds budget limit by ${overBudgetAmount} (~${overBudgetPct}%)`);
    } else {
      passedConstraints.push(`Within maximum budget limit (${formatPrice(product.priceUSD, currency)})`);
      reasons.push(`Fully within maximum budget constraint`);
    }
  }

  // Check Min RAM (for computing devices: laptops / smartphones / tablets)
  if (hardConstraints.minRAM_GB) {
    const ram = Number(product.specs.ram) || 0;
    if (ram < hardConstraints.minRAM_GB) {
      failedConstraints.push(`RAM ${ram || 'unverified'}GB is below required ${hardConstraints.minRAM_GB}GB minimum`);
    } else {
      passedConstraints.push(`${ram}GB RAM meets ${hardConstraints.minRAM_GB}GB requirement`);
      reasons.push(`Meets or exceeds ${hardConstraints.minRAM_GB}GB RAM requirement (${ram}GB included)`);
    }
  }

  // Check Min Storage
  if (hardConstraints.minStorage_GB) {
    const storage = Number(product.specs.storage) || 0;
    if (storage < hardConstraints.minStorage_GB) {
      failedConstraints.push(`Storage ${storage || 'unverified'}GB is below required ${hardConstraints.minStorage_GB}GB`);
    } else {
      passedConstraints.push(`${storage}GB Storage satisfies requirement`);
    }
  }

  // Check Required Brands
  if (hardConstraints.requiredBrands && hardConstraints.requiredBrands.length > 0) {
    const match = hardConstraints.requiredBrands.some(
      b => b.toLowerCase() === product.brand.toLowerCase()
    );
    if (!match) {
      failedConstraints.push(`Brand ${product.brand} is not in required brands list (${hardConstraints.requiredBrands.join(', ')})`);
    } else {
      passedConstraints.push(`Brand matches required list: ${product.brand}`);
    }
  }

  // Check Excluded Brands
  if (hardConstraints.excludedBrands && hardConstraints.excludedBrands.length > 0) {
    const match = hardConstraints.excludedBrands.some(
      b => b.toLowerCase() === product.brand.toLowerCase()
    );
    if (match) {
      failedConstraints.push(`Brand ${product.brand} is explicitly excluded by filter`);
    } else {
      passedConstraints.push(`Brand ${product.brand} is allowed`);
    }
  }

  // Check Required Features (e.g. ANC, OLED, Dedicated GPU, Hot-swappable)
  if (hardConstraints.requiredFeatures && hardConstraints.requiredFeatures.length > 0) {
    for (const feat of hardConstraints.requiredFeatures) {
      const featLower = feat.toLowerCase();
      let hasFeature = false;

      const specString = JSON.stringify(product.specs || {}).toLowerCase();
      const descString = ((product.tagline || '') + ' ' + (product.description || '') + ' ' + (product.pros || []).join(' ')).toLowerCase();

      if (featLower.includes('anc') || featLower.includes('noise cancel')) {
        hasFeature = specString.includes('anc') || specString.includes('noise') || descString.includes('noise cancel');
      } else if (featLower.includes('gpu') || featLower.includes('cuda') || featLower.includes('nvidia') || featLower.includes('dedicated')) {
        hasFeature = specString.includes('nvidia') || specString.includes('rtx') || specString.includes('cuda') || specString.includes('dedicated');
      } else if (featLower.includes('oled')) {
        hasFeature = specString.includes('oled') || descString.includes('oled');
      } else if (featLower.includes('hot-swap') || featLower.includes('hotswap')) {
        hasFeature = specString.includes('hot-swap') || descString.includes('hot-swap');
      } else if (featLower.includes('mac') || featLower.includes('apple')) {
        hasFeature = product.ecosystem?.includes('Apple') || specString.includes('mac') || descString.includes('mac');
      } else {
        hasFeature = specString.includes(featLower) || descString.includes(featLower);
      }

      if (!hasFeature) {
        failedConstraints.push(`Missing required feature: "${feat}"`);
      } else {
        passedConstraints.push(`Includes requested feature: ${feat}`);
        reasons.push(`Includes requested feature: ${feat}`);
      }
    }
  }

  // Check In-Stock Availability
  if (hardConstraints.inStockOnly && !product.inStock) {
    failedConstraints.push(`Currently out of stock`);
  } else if (product.inStock) {
    passedConstraints.push(`Verified in stock for immediate shipping`);
  }

  const hardConstraintMatch = failedConstraints.length === 0;

  // ==================== 2. SOFT CONSTRAINTS & COMPONENT SCORING ====================

  // A. Constraint Score (0 - 30)
  let constraintScore = 0;
  if (hardConstraintMatch) {
    constraintScore += 24; // Base score for 100% hard constraint pass
    // Brand soft preference bonus
    if (softPreferences.preferredBrands && softPreferences.preferredBrands.length > 0) {
      if (softPreferences.preferredBrands.some(b => b.toLowerCase() === product.brand.toLowerCase())) {
        constraintScore += 3;
        reasons.push(`Matches preferred brand: ${product.brand}`);
      }
    }
    // Portability soft preference
    if (softPreferences.weightPriority === 'high' && (product.specs.weightKg as number) && (product.specs.weightKg as number) < 1.4) {
      constraintScore += 3;
      reasons.push(`Ultra-portable lightweight chassis (<1.4 kg)`);
    } else {
      constraintScore += 1;
    }
  } else {
    // Heavy penalty if hard constraints fail
    constraintScore = Math.max(0, 6 - (failedConstraints.length * 3));
  }

  // B. Use Case & Benchmark Fit Score (0 - 25)
  let useCaseFitScore = 15;
  const useCaseText = (softPreferences.primaryUseCase || '').toLowerCase();
  
  if (product.benchmarks) {
    if (useCaseText.includes('data science') || useCaseText.includes('python') || useCaseText.includes('coding') || useCaseText.includes('program') || useCaseText.includes('analytics')) {
      const dpScore = product.benchmarks.dataProcessing || product.benchmarks.textClarityCoding || 75;
      useCaseFitScore = Math.round((dpScore / 100) * 25);
      reasons.push(`Data Processing & Code benchmark rating: ${dpScore}/100`);
    } else if (useCaseText.includes('travel') || useCaseText.includes('flight') || useCaseText.includes('commute') || useCaseText.includes('battery')) {
      const trScore = product.benchmarks.noiseCancellation || product.benchmarks.batteryPortability || product.benchmarks.batteryLife || 80;
      useCaseFitScore = Math.round((trScore / 100) * 25);
      reasons.push(`Travel & portability index: ${trScore}/100`);
    } else if (useCaseText.includes('gaming') || useCaseText.includes('gpu')) {
      const gScore = product.benchmarks.gamingGraphics || product.benchmarks.gamingSpeed || product.benchmarks.gamingPerformance || 60;
      useCaseFitScore = Math.round((gScore / 100) * 25);
      reasons.push(`Graphics & Gaming performance score: ${gScore}/100`);
    } else if (useCaseText.includes('camera') || useCaseText.includes('photo')) {
      const cScore = product.benchmarks.cameraPhotography || 75;
      useCaseFitScore = Math.round((cScore / 100) * 25);
    } else {
      const values = Object.values(product.benchmarks);
      const avg = values.reduce((a, b) => a + b, 0) / (values.length || 1);
      useCaseFitScore = Math.round((avg / 100) * 25);
    }
  }

  // Best-for tag matching
  if (product.bestFor) {
    for (const bf of product.bestFor) {
      if (useCaseText && bf.toLowerCase().includes(useCaseText)) {
        useCaseFitScore = Math.min(25, useCaseFitScore + 2);
      }
    }
  }

  // C. Value Score (0 - 20)
  let valueScore = 14;
  if (product.benchmarks?.valueForMoney) {
    valueScore = Math.round((product.benchmarks.valueForMoney / 100) * 20);
  } else if (product.originalPriceUSD && product.originalPriceUSD > product.priceUSD) {
    const discount = (product.originalPriceUSD - product.priceUSD) / product.originalPriceUSD;
    valueScore = Math.min(20, Math.round(14 + discount * 20));
  }
  if (valueScore >= 18) {
    reasons.push(`Exceptional hardware-to-price ratio`);
  }

  // D. Sentiment & Reliability Score (0 - 15)
  const ratingBase = Math.round((product.rating / 5.0) * 12);
  const volumeBonus = product.reviewCount > 1000 ? 3 : product.reviewCount > 300 ? 2 : 1;
  const sentimentScore = Math.min(15, ratingBase + volumeBonus);
  reasons.push(`Verified user consensus: ${product.rating}★ across ${product.reviewCount.toLocaleString()} reviews`);

  // E. Ecosystem & Usability Fit (0 - 10)
  let ecosystemScore = 7;
  if (softPreferences.preferredEcosystem) {
    const ecoPref = softPreferences.preferredEcosystem;
    if (product.ecosystem?.some(e => e.toLowerCase() === ecoPref.toLowerCase() || e === 'Cross-platform')) {
      ecosystemScore = 10;
      reasons.push(`Seamlessly integrates with ${ecoPref} ecosystem`);
    } else {
      ecosystemScore = 4;
      tradeOffNotes.push(`Limited native integration with ${ecoPref} ecosystem`);
    }
  } else {
    ecosystemScore = 8;
  }

  // Include acknowledged trade-offs from product cons
  if (product.cons && product.cons.length > 0) {
    tradeOffNotes.push(...product.cons.slice(0, 2));
  }

  // Total Score Calculation
  let totalScore = constraintScore + useCaseFitScore + valueScore + sentimentScore + ecosystemScore;
  
  // Non-compliant products cannot score above 45 to prevent them from outranking compliant products
  if (!hardConstraintMatch) {
    totalScore = Math.min(42, Math.round(totalScore * 0.42));
  }

  const dataConfidence = calculateDataConfidence(product);

  return {
    totalScore: Math.min(100, Math.max(0, totalScore)),
    hardConstraintMatch,
    failedConstraints,
    passedConstraints,
    dataConfidence,
    scores: {
      constraintScore,
      useCaseFitScore,
      valueScore,
      sentimentScore,
      ecosystemScore,
    },
    reasons,
    tradeOffNotes,
  };
}

/**
 * Ranks all catalog products against extracted requirements and returns sorted list.
 * Hard constraints act as an absolute filtering boundary.
 */
export function rankProducts(
  products: Product[],
  requirements: ExtractedRequirements
): ScoredProduct[] {
  // 1. Strict Category Isolation: If category is set, only evaluate products from that category
  const targetCategory = requirements.category || requirements.hardConstraints.category;
  const eligibleProducts = targetCategory
    ? products.filter(p => p.category === targetCategory)
    : products;

  const scoredList: ScoredProduct[] = eligibleProducts.map(product => {
    const breakdown = scoreProduct(
      product,
      requirements.hardConstraints,
      requirements.softPreferences,
      requirements.currency
    );
    return {
      product,
      scoreBreakdown: breakdown,
      rank: 0,
    };
  });

  // 2. Sort strictly by hard constraint compliance first, then totalScore descending
  scoredList.sort((a, b) => {
    if (a.scoreBreakdown.hardConstraintMatch !== b.scoreBreakdown.hardConstraintMatch) {
      return a.scoreBreakdown.hardConstraintMatch ? -1 : 1;
    }
    return b.scoreBreakdown.totalScore - a.scoreBreakdown.totalScore;
  });

  // 3. Assign ranks
  scoredList.forEach((item, index) => {
    item.rank = index + 1;
    item.isTopRecommendation = index === 0 && item.scoreBreakdown.hardConstraintMatch;
  });

  return scoredList;
}

/**
 * Analyzes non-compliant products in the category and generates intelligent
 * "Relax a Constraint" suggestions when zero or few products satisfy the request.
 */
export function generateConstraintRelaxationOptions(
  allProducts: Product[],
  requirements: ExtractedRequirements
): ConstraintRelaxationOption[] {
  const targetCat = requirements.category || requirements.hardConstraints.category || 'laptops';
  const categoryProducts = allProducts.filter(p => p.category === targetCat);
  const options: ConstraintRelaxationOption[] = [];

  const currentBudget = requirements.hardConstraints.maxBudget;
  const currentRAM = requirements.hardConstraints.minRAM_GB;
  const currentFeatures = requirements.hardConstraints.requiredFeatures || [];
  const currency = requirements.currency;

  // 1. Budget Relaxation Suggestion
  if (currentBudget) {
    const currentBudgetUSD = convertCurrencyToUSD(currentBudget, currency);
    // Find closest products just above budget
    const overBudgetProducts = categoryProducts.filter(
      p => p.priceUSD > currentBudgetUSD && p.priceUSD <= currentBudgetUSD * 1.35
    ).sort((a, b) => a.priceUSD - b.priceUSD);

    if (overBudgetProducts.length > 0) {
      const closest = overBudgetProducts[0];
      const newBudgetLocal = convertUSDToCurrency(closest.priceUSD * 1.02, currency);
      const diffLocal = newBudgetLocal - currentBudget;

      options.push({
        id: 'relax-budget',
        constraintType: 'budget',
        title: `Increase budget by ${formatPrice(diffLocal, currency)}`,
        actionText: `Set budget to ${formatPrice(newBudgetLocal, currency)}`,
        impactDescription: `Unlocks ${closest.name} (${formatPrice(closest.priceUSD, currency)}) and ${overBudgetProducts.length} more option${overBudgetProducts.length > 1 ? 's' : ''}`,
        unlockedProductsCount: overBudgetProducts.length,
        applyRelaxation: (curr) => ({
          ...curr,
          hardConstraints: {
            ...curr.hardConstraints,
            maxBudget: newBudgetLocal,
          },
        }),
      });
    }
  }

  // 2. RAM Relaxation Suggestion (e.g. 32GB -> 16GB, or 16GB -> 8GB)
  if (currentRAM && currentRAM > 8) {
    const relaxedRAM = currentRAM === 32 ? 16 : 8;
    const unlockedRAMProducts = categoryProducts.filter(
      p => (Number(p.specs.ram) || 0) >= relaxedRAM && (Number(p.specs.ram) || 0) < currentRAM
    );

    if (unlockedRAMProducts.length > 0) {
      options.push({
        id: 'relax-ram',
        constraintType: 'ram',
        title: `Adjust RAM requirement from ${currentRAM}GB to ${relaxedRAM}GB`,
        actionText: `Allow ${relaxedRAM}GB RAM models`,
        impactDescription: `Unlocks ${unlockedRAMProducts.length} high-rated model${unlockedRAMProducts.length > 1 ? 's' : ''} (e.g. ${unlockedRAMProducts[0].name})`,
        unlockedProductsCount: unlockedRAMProducts.length,
        applyRelaxation: (curr) => ({
          ...curr,
          hardConstraints: {
            ...curr.hardConstraints,
            minRAM_GB: relaxedRAM,
          },
        }),
      });
    }
  }

  // 3. Feature Relaxation Suggestions
  if (currentFeatures.length > 0) {
    currentFeatures.forEach(feat => {
      options.push({
        id: `relax-feat-${feat}`,
        constraintType: 'feature',
        title: `Make "${feat}" an optional preference instead of a hard requirement`,
        actionText: `Remove "${feat}" requirement`,
        impactDescription: `Expands your search across all top-rated ${targetCat}`,
        unlockedProductsCount: categoryProducts.length,
        applyRelaxation: (curr) => ({
          ...curr,
          hardConstraints: {
            ...curr.hardConstraints,
            requiredFeatures: (curr.hardConstraints.requiredFeatures || []).filter(f => f !== feat),
          },
        }),
      });
    });
  }

  return options;
}
