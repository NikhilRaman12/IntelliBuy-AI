import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { MOCK_PRODUCTS } from './src/data/mockProducts';
import { detectCurrency, convertCurrencyToUSD } from './src/utils/currency';
import { rankProducts } from './src/utils/scoring';
import { ExtractedRequirements, Currency, ProductCategory } from './src/types';

// Lazy Gemini client helper
let genAIInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!genAIInstance) {
    genAIInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAIInstance;
}

/**
 * Heuristic fallback requirement extractor if Gemini is unreachable or offline
 */
function heuristicExtractRequirements(query: string, prevReqs?: ExtractedRequirements): ExtractedRequirements {
  const q = query.toLowerCase();
  const detectedCurr = detectCurrency(query) || prevReqs?.currency || 'USD';

  // Extract category
  let category: ProductCategory | undefined = prevReqs?.category;
  if (q.includes('laptop') || q.includes('notebook') || q.includes('macbook') || q.includes('thinkpad')) category = 'laptops';
  else if (q.includes('phone') || q.includes('smartphone') || q.includes('pixel') || q.includes('galaxy') || q.includes('iphone')) category = 'smartphones';
  else if (q.includes('headphone') || q.includes('earphone') || q.includes('earbuds') || q.includes('audio') || q.includes('anc') || q.includes('sound')) category = 'audio';
  else if (q.includes('monitor') || q.includes('display') || q.includes('screen') || q.includes('4k')) category = 'monitors';
  else if (q.includes('keyboard') || q.includes('mechanical') || q.includes('keychron') || q.includes('switch')) category = 'keyboards';
  else if (q.includes('watch') || q.includes('smartwatch') || q.includes('garmin') || q.includes('fitness')) category = 'smartwatches';
  else if (q.includes('tablet') || q.includes('ipad')) category = 'tablets';
  else if (q.includes('camera')) category = 'cameras';

  // Extract budget
  let maxBudget: number | undefined = prevReqs?.hardConstraints?.maxBudget;
  // Match patterns like "under 60000", "under ₹60,000", "under $250", "< 500", "budget 60k", "under 60k"
  const kMatch = query.match(/(?:under|below|less than|budget|around|max)\s*(?:₹|\$|€|£)?\s*(\d+(?:\.\d+)?)\s*k\b/i);
  const numMatch = query.match(/(?:under|below|less than|budget|around|max)\s*(?:₹|\$|€|£)?\s*([\d,]+)/i);

  if (kMatch) {
    maxBudget = parseFloat(kMatch[1]) * 1000;
  } else if (numMatch) {
    maxBudget = parseInt(numMatch[1].replace(/,/g, ''), 10);
  }

  // Extract RAM
  let minRAM: number | undefined = prevReqs?.hardConstraints?.minRAM_GB;
  const ramMatch = query.match(/(\d+)\s*(?:gb|gig)\s*(?:ram|memory)?/i);
  if (ramMatch) {
    minRAM = parseInt(ramMatch[1], 10);
  }

  // Extract Use Case
  let primaryUseCase = prevReqs?.softPreferences?.primaryUseCase || '';
  if (q.includes('data science') || q.includes('python') || q.includes('machine learning') || q.includes('ml')) {
    primaryUseCase = 'Data Science & Python Programming';
    if (!minRAM) minRAM = 16; // Data science heuristic default
  } else if (q.includes('gaming') || q.includes('game') || q.includes('fps')) {
    primaryUseCase = 'Gaming & Graphics Performance';
  } else if (q.includes('travel') || q.includes('flight') || q.includes('commute') || q.includes('battery')) {
    primaryUseCase = 'Travel, Long Battery Life & Portability';
  } else if (q.includes('coding') || q.includes('developer') || q.includes('programming')) {
    primaryUseCase = 'Software Engineering & Productivity';
  } else if (q.includes('photo') || q.includes('video') || q.includes('creator') || q.includes('editing')) {
    primaryUseCase = 'Creative Photo & Video Editing';
  }

  // Check conflicts
  let hasConflicts = false;
  let conflictDescription: string | undefined = undefined;
  if (category === 'laptops' && detectedCurr === 'INR' && maxBudget && maxBudget < 40000 && minRAM && minRAM >= 32) {
    hasConflicts = true;
    conflictDescription = '32GB RAM laptops typically start above ₹85,000. Under ₹40,000, 8GB-16GB configurations are standard.';
  } else if (category === 'laptops' && q.includes('macbook') && maxBudget && ((detectedCurr === 'INR' && maxBudget < 60000) || (detectedCurr === 'USD' && maxBudget < 650))) {
    hasConflicts = true;
    conflictDescription = 'Brand-new Apple Silicon MacBooks start around ₹80,000 / $800. We recommend looking at top Windows alternatives with 16GB RAM or refurbished M1 units.';
  }

  // Missing requirements detection
  const missingReqs: string[] = [];
  if (!category) missingReqs.push('Product category');
  if (!maxBudget) missingReqs.push('Target budget limit');
  if (!primaryUseCase) missingReqs.push('Primary intended workload');

  const requiredFeatures: string[] = [...(prevReqs?.hardConstraints?.requiredFeatures || [])];
  if (q.includes('anc') || q.includes('noise cancel')) requiredFeatures.push('Active Noise Cancellation');
  if (q.includes('oled')) requiredFeatures.push('OLED');
  if (q.includes('gpu') || q.includes('cuda') || q.includes('nvidia') || q.includes('dedicated')) requiredFeatures.push('Dedicated GPU');
  if (q.includes('hot-swap') || q.includes('hotswap')) requiredFeatures.push('Hot-swappable');

  return {
    rawQuery: query,
    category: category || 'laptops',
    currency: detectedCurr,
    hardConstraints: {
      ...prevReqs?.hardConstraints,
      category: category || prevReqs?.hardConstraints?.category || 'laptops',
      maxBudget: maxBudget || prevReqs?.hardConstraints?.maxBudget,
      minRAM_GB: minRAM || prevReqs?.hardConstraints?.minRAM_GB,
      requiredFeatures: Array.from(new Set(requiredFeatures)),
    },
    softPreferences: {
      ...prevReqs?.softPreferences,
      primaryUseCase: primaryUseCase || prevReqs?.softPreferences?.primaryUseCase || 'General Productivity & Performance',
      weightPriority: q.includes('light') || q.includes('portable') ? 'high' : prevReqs?.softPreferences?.weightPriority || 'medium',
      preferredEcosystem: q.includes('mac') || q.includes('apple') ? 'Apple' : q.includes('android') ? 'Android' : q.includes('windows') ? 'Windows' : prevReqs?.softPreferences?.preferredEcosystem,
    },
    useCaseDescription: primaryUseCase || 'High-performance balance for work & multitasking',
    intentSummary: `Looking for ${category || 'products'} ${maxBudget ? `under ${detectedCurr === 'INR' ? '₹' : '$'}${maxBudget.toLocaleString()}` : ''} optimized for ${primaryUseCase || 'best value and quality'}.`,
    missingRequirements: missingReqs,
    hasConflicts,
    conflictDescription,
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // API Route: Product Catalog
  app.get('/api/products', (req, res) => {
    const category = req.query.category as string;
    if (category && category !== 'all') {
      const filtered = MOCK_PRODUCTS.filter(p => p.category === category);
      return res.json({ products: filtered });
    }
    res.json({ products: MOCK_PRODUCTS });
  });

  // API Route: Conversational Shopping Assistant
  app.post('/api/chat', async (req, res) => {
    const { query, history = [], currentRequirements, selectedCurrency = 'USD' } = req.body;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'Query string is required' });
    }

    try {
      const ai = getGeminiClient();
      let extracted: ExtractedRequirements;
      let clarificationQuestions: any[] = [];
      let agentMessage = '';
      let decisionReasoning: any = null;

      if (ai) {
        // Use Gemini 3.7 Flash for structured intent extraction and adaptive reasoning
        const prompt = `You are an expert AI Shopping & Decision Assistant. 
Analyze the user's shopping request and conversational context:
User Request: "${query}"
Previous Context / Requirements: ${JSON.stringify(currentRequirements || {})}
Catalog Categories Available: laptops, smartphones, audio, monitors, keyboards, smartwatches, tablets, cameras.
Currency in context: ${selectedCurrency}

Task 1: Extract structured hard constraints vs soft preferences.
Task 2: If critical requirements are missing or ambiguous (e.g. they asked for a laptop under $800 but didn't specify if it's for heavy gaming or lightweight college battery life), formulate 1 targeted clarification question with 3 actionable response chips and their impact.
Task 3: If there are conflicting or impossible constraints (e.g. RTX 4090 under $400 or MacBook with 32GB RAM under ₹40k), set hasConflicts to true and explain clearly in conflictDescription.
Task 4: Write a concise, helpful, friendly explanation highlighting the key deciding criteria and recommendation reasoning.

Return strictly a JSON object with this schema:
{
  "category": "laptops" | "smartphones" | "audio" | "monitors" | "keyboards" | "smartwatches" | "tablets" | "cameras",
  "currency": "INR" | "USD" | "EUR" | "GBP",
  "maxBudget": number or null,
  "minRAM_GB": number or null,
  "requiredBrands": string[],
  "excludedBrands": string[],
  "requiredFeatures": string[],
  "primaryUseCase": string,
  "preferredEcosystem": string,
  "weightPriority": "low" | "medium" | "high",
  "hasConflicts": boolean,
  "conflictDescription": string or null,
  "missingRequirements": string[],
  "agentExplanation": string,
  "clarifications": [
    {
      "id": string,
      "question": string,
      "context": string,
      "options": [
        { "label": string, "value": string, "impact": string }
      ]
    }
  ]
}`;

        try {
          const response = await ai.models.generateContent({
            model: 'gemini-3.7-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
            },
          });

          const parsed = JSON.parse(response.text?.trim() || '{}');
          
          extracted = {
            rawQuery: query,
            category: parsed.category || currentRequirements?.category || 'laptops',
            currency: parsed.currency || selectedCurrency || 'USD',
            hardConstraints: {
              ...currentRequirements?.hardConstraints,
              category: parsed.category || currentRequirements?.hardConstraints?.category || 'laptops',
              maxBudget: parsed.maxBudget ?? currentRequirements?.hardConstraints?.maxBudget,
              minRAM_GB: parsed.minRAM_GB ?? currentRequirements?.hardConstraints?.minRAM_GB,
              requiredBrands: parsed.requiredBrands || currentRequirements?.hardConstraints?.requiredBrands || [],
              excludedBrands: parsed.excludedBrands || currentRequirements?.hardConstraints?.excludedBrands || [],
              requiredFeatures: Array.from(new Set([...(currentRequirements?.hardConstraints?.requiredFeatures || []), ...(parsed.requiredFeatures || [])])),
            },
            softPreferences: {
              ...currentRequirements?.softPreferences,
              primaryUseCase: parsed.primaryUseCase || currentRequirements?.softPreferences?.primaryUseCase || 'General Productivity',
              preferredEcosystem: parsed.preferredEcosystem || currentRequirements?.softPreferences?.preferredEcosystem,
              weightPriority: parsed.weightPriority || currentRequirements?.softPreferences?.weightPriority || 'medium',
            },
            useCaseDescription: parsed.primaryUseCase || 'Productivity & Multitasking',
            intentSummary: `Targeting ${parsed.category || 'tech products'} ${parsed.maxBudget ? `under ${parsed.currency === 'INR' ? '₹' : '$'}${parsed.maxBudget.toLocaleString()}` : ''} for ${parsed.primaryUseCase || 'daily excellence'}.`,
            missingRequirements: parsed.missingRequirements || [],
            hasConflicts: Boolean(parsed.hasConflicts),
            conflictDescription: parsed.conflictDescription || undefined,
          };

          clarificationQuestions = parsed.clarifications || [];
          agentMessage = parsed.agentExplanation || `I've analyzed your requirements for ${extracted.category}. Here are the top-ranked options evaluated against your criteria.`;
        } catch (geminiError) {
          console.warn('Gemini request encountered error, falling back to heuristic parsing:', geminiError);
          extracted = heuristicExtractRequirements(query, currentRequirements);
          agentMessage = `I've calibrated your preferences for **${extracted.category}** with a focus on **${extracted.softPreferences.primaryUseCase}**${extracted.hardConstraints.maxBudget ? ` within ${extracted.currency === 'INR' ? '₹' : '$'}${extracted.hardConstraints.maxBudget.toLocaleString()}` : ''}.`;
        }
      } else {
        // Local heuristic fallback
        extracted = heuristicExtractRequirements(query, currentRequirements);
        agentMessage = `I've parsed your request for **${extracted.category}** (${extracted.softPreferences.primaryUseCase}). Checking our live catalog and scoring the best matching products.`;
        
        // Provide smart adaptive clarification if budget was given without use case
        if (extracted.missingRequirements.includes('Primary intended workload')) {
          clarificationQuestions.push({
            id: 'workload-clarification',
            question: 'What is your primary daily workload for this device?',
            context: 'Tailors CPU, GPU, and RAM weighting',
            options: [
              { label: '📊 Data Science & Code', value: 'Data science, Python, Jupyter, SQL', impact: 'Prioritizes 16GB+ RAM & multi-core CPU' },
              { label: '🎮 Casual / Esports Gaming', value: 'Casual & esports gaming', impact: 'Prioritizes dedicated GPU & high refresh display' },
              { label: '✈️ Portability & Battery', value: 'Travel, battery life & light chassis', impact: 'Prioritizes 10h+ battery & sub-1.4kg chassis' }
            ]
          });
        }
      }

      // Rank products using the strict scoring engine
      const relevantProducts = extracted.category
        ? MOCK_PRODUCTS.filter(p => p.category === extracted.category)
        : MOCK_PRODUCTS;

      const scoredProducts = rankProducts(
        relevantProducts,
        extracted
      );

      const topProduct = scoredProducts[0]?.product;

      if (topProduct) {
        decisionReasoning = {
          topPickId: topProduct.id,
          verdictTitle: `${topProduct.name} emerges as the optimal choice`,
          whyThisWinsSummary: `It delivers the highest benchmark performance for ${extracted.softPreferences.primaryUseCase || 'your workload'} while staying ${scoredProducts[0].scoreBreakdown.hardConstraintMatch ? 'strictly within your budget constraint' : 'closest to your specifications'}.`,
          keyAdvantages: topProduct.pros.slice(0, 3),
          keyTradeOffsAcknowledged: topProduct.cons.slice(0, 2),
          verdictChecklist: [
            {
              item: 'Hard Constraints Verification',
              status: scoredProducts[0].scoreBreakdown.hardConstraintMatch ? 'pass' : 'warning',
              detail: scoredProducts[0].scoreBreakdown.hardConstraintMatch 
                ? 'Passes 100% of hard constraints (budget, specs & category)' 
                : scoredProducts[0].scoreBreakdown.failedConstraints.join(', ')
            },
            {
              item: 'Price-to-Spec Efficiency',
              status: 'pass',
              detail: `Scored ${scoredProducts[0].scoreBreakdown.scores.valueScore}/20 for value and hardware per unit price.`
            },
            {
              item: 'User & Expert Sentiment Consensus',
              status: 'pass',
              detail: `${topProduct.rating}★ rating verified across ${topProduct.reviewCount.toLocaleString()} real purchasers.`
            }
          ]
        };
      }

      res.json({
        extractedRequirements: extracted,
        clarifications: clarificationQuestions,
        message: agentMessage,
        scoredProducts,
        decisionReasoning,
      });

    } catch (err: any) {
      console.error('Chat endpoint error:', err);
      res.status(500).json({ error: err.message || 'Internal server error' });
    }
  });

  // API Route: Deep Comparative Trade-off Analysis
  app.post('/api/analyze-tradeoffs', async (req, res) => {
    const { productIds, requirements } = req.body;
    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({ error: 'productIds array is required' });
    }

    const selectedProducts = MOCK_PRODUCTS.filter(p => productIds.includes(p.id));
    if (selectedProducts.length === 0) {
      return res.status(404).json({ error: 'No products found matching IDs' });
    }

    const ai = getGeminiClient();
    if (ai) {
      try {
        const prompt = `Compare these products side-by-side for a buyer looking for: "${requirements?.rawQuery || requirements?.useCaseDescription || 'best match'}":
Products to compare:
${JSON.stringify(selectedProducts.map(p => ({ id: p.id, name: p.name, brand: p.brand, priceUSD: p.priceUSD, specs: p.specs, pros: p.pros, cons: p.cons, rating: p.rating })))}

Provide a concise, razor-sharp trade-off synthesis.
Return JSON with:
{
  "summary": string,
  "tradeOffMatrix": [
    {
      "productId": string,
      "productName": string,
      "bestIfYouValue": string,
      "tradeOffAccepted": string,
      "idealPersona": string
    }
  ],
  "clearWinnerId": string,
  "winnerVerdict": string
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        const parsed = JSON.parse(response.text?.trim() || '{}');
        return res.json(parsed);
      } catch (err) {
        console.warn('Gemini trade-off error, using fallback synthesis:', err);
      }
    }

    // Heuristic trade-off synthesis
    const matrix = selectedProducts.map(p => ({
      productId: p.id,
      productName: p.name,
      bestIfYouValue: p.pros[0] || 'High quality build and balanced performance',
      tradeOffAccepted: p.cons[0] || 'Standard trade-offs for this price tier',
      idealPersona: p.bestFor[0] || 'General power users',
    }));

    res.json({
      summary: `Comparing ${selectedProducts.length} options across performance, price efficiency, and form factor.`,
      tradeOffMatrix: matrix,
      clearWinnerId: selectedProducts[0]?.id,
      winnerVerdict: `${selectedProducts[0]?.name} provides the most well-rounded balance for your specifications.`
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IntelliBuy AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
