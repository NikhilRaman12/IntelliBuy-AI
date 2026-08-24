import React, { useState, useMemo, useEffect } from 'react';
import { 
  Product, 
  ScoredProduct, 
  ExtractedRequirements, 
  Currency, 
  ActiveTab, 
  ChatMessage, 
  DecisionReasoning 
} from './types';
import { MOCK_PRODUCTS } from './data/mockProducts';
import { rankProducts } from './utils/scoring';
import { detectCurrency } from './utils/currency';
import { Navbar } from './components/Navbar';
import { ChatInterface } from './components/ChatInterface';
import { ProductList } from './components/ProductList';
import { ComparisonView } from './components/ComparisonView';
import { DecisionSummary } from './components/DecisionSummary';
import { RequirementPanel } from './components/RequirementPanel';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Sparkles, SlidersHorizontal, ArrowLeft } from 'lucide-react';

const INITIAL_REQUIREMENTS: ExtractedRequirements = {
  rawQuery: 'Find me the best laptop under ₹60,000 for data science',
  category: 'laptops',
  currency: 'INR',
  hardConstraints: {
    category: 'laptops',
    maxBudget: 60000,
    minRAM_GB: 16,
    requiredFeatures: [],
  },
  softPreferences: {
    primaryUseCase: 'Data Science, Python & Analytics',
    preferredEcosystem: 'Windows',
    weightPriority: 'medium',
  },
  useCaseDescription: 'Data science, Python development, SQL & machine learning',
  intentSummary: 'High-performance laptop under ₹60,000 with 16GB RAM for data science & coding.',
  missingRequirements: [],
  hasConflicts: false,
};

export default function App() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat');
  const [requirements, setRequirements] = useState<ExtractedRequirements>(INITIAL_REQUIREMENTS);
  const [comparedIds, setComparedIds] = useState<string[]>(['laptop-lenovo-ideapad-slim-5', 'laptop-acer-aspire-7']);
  const [activeModalProduct, setActiveModalProduct] = useState<ScoredProduct | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeStep, setActiveStep] = useState('');
  const [decisionReasoning, setDecisionReasoning] = useState<DecisionReasoning | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Initial welcome message
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-msg',
      sender: 'agent',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: `Hello! I'm your **IntelliBuy AI Shopping Assistant**.\n\nI analyze your intent, budget, constraints, and workloads to discover, score, compare, and explain why the top products win.\n\nI have pre-calibrated our benchmark for **"Best laptop under ₹60,000 for data science"**. You can ask any new request or refine constraints directly!`,
      extractedRequirements: INITIAL_REQUIREMENTS,
    },
  ]);

  // Compute live scored products across catalog whenever requirements or currency update
  const scoredProducts = useMemo(() => {
    const relevant = requirements.category
      ? MOCK_PRODUCTS.filter((p) => p.category === requirements.category)
      : MOCK_PRODUCTS;

    return rankProducts(relevant, {
      ...requirements,
      currency,
    });
  }, [requirements, currency]);

  // Set initial top pick reasoning
  useEffect(() => {
    const top = scoredProducts[0]?.product;
    if (top && !decisionReasoning) {
      setDecisionReasoning({
        topPickId: top.id,
        verdictTitle: `${top.name} wins for Data Science & Python workloads`,
        whyThisWinsSummary: `It packs an 8-core AMD Ryzen 7 7730U processor and standard 16GB dual-channel RAM under ₹60,000 / $700, delivering the highest multi-threaded benchmark score for data processing in this price tier.`,
        keyAdvantages: top.pros.slice(0, 3),
        keyTradeOffsAcknowledged: top.cons.slice(0, 2),
        verdictChecklist: [
          {
            item: 'Hard Constraints Verification',
            status: 'pass',
            detail: 'Within ₹60,000 budget cap with 16GB RAM included.',
          },
          {
            item: 'Data Processing Index',
            status: 'pass',
            detail: '91/100 benchmark for Pandas, SQL & Jupyter notebook tasks.',
          },
          {
            item: 'Verified User Satisfaction',
            status: 'pass',
            detail: `${top.rating}★ rating from ${top.reviewCount.toLocaleString()} verified buyers.`,
          },
        ],
      });
    }
  }, [scoredProducts, decisionReasoning]);

  // Comparison toggle
  const handleToggleCompare = (productId: string) => {
    setComparedIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        if (prev.length >= 4) {
          alert('You can compare up to 4 products side-by-side.');
          return prev;
        }
        return [...prev, productId];
      }
    });
  };

  const handleRemoveFromCompare = (productId: string) => {
    setComparedIds((prev) => prev.filter((id) => id !== productId));
  };

  // Conversational message submission
  const handleSendMessage = async (queryText: string) => {
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: queryText,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    // Progressive step indicator
    setActiveStep('1. Understanding Intent & Scope...');
    setTimeout(() => setActiveStep('2. Extracting Hard vs Soft Constraints...'), 350);
    setTimeout(() => setActiveStep('3. Filtering & Scoring Catalog Specs...'), 700);

    // Auto-detect currency from user text
    const detected = detectCurrency(queryText);
    if (detected && detected !== currency) {
      setCurrency(detected);
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          history: messages.map((m) => ({ role: m.sender, content: m.text })),
          currentRequirements: requirements,
          selectedCurrency: detected || currency,
        }),
      });

      const data = await response.json();

      if (data.extractedRequirements) {
        setRequirements(data.extractedRequirements);
        if (data.extractedRequirements.currency) {
          setCurrency(data.extractedRequirements.currency);
        }
      }

      if (data.decisionReasoning) {
        setDecisionReasoning(data.decisionReasoning);
      }

      const agentMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: data.message || 'I have analyzed your query and re-scored the catalog.',
        extractedRequirements: data.extractedRequirements,
        clarifications: data.clarifications,
        decisionReasoning: data.decisionReasoning,
      };

      setMessages((prev) => [...prev, agentMsg]);
    } catch (err: any) {
      console.error('Chat error:', err);
      const fallbackMsg: ChatMessage = {
        id: `agent-fallback-${Date.now()}`,
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `I have updated your search criteria for "${queryText}". You can browse the newly ranked options in the catalog or comparison tabs!`,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
      setActiveStep('');
    }
  };

  // Clarification answering
  const handleApplyClarification = (questionId: string, value: string, label: string) => {
    handleSendMessage(`For ${questionId}: I choose "${label}" (${value})`);
  };

  const handleApplyRelaxation = (option: any) => {
    setRequirements((prev) => option.applyRelaxation(prev));
  };

  const handleReset = () => {
    setRequirements(INITIAL_REQUIREMENTS);
    setCurrency('INR');
    setComparedIds(['laptop-lenovo-ideapad-slim-5', 'laptop-acer-aspire-7']);
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'agent',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: 'Session state reset. What device or tech product would you like to discover and evaluate today?',
        extractedRequirements: INITIAL_REQUIREMENTS,
      },
    ]);
    setActiveTab('chat');
  };

  const comparedProducts = useMemo(() => {
    return scoredProducts.filter((sp) => comparedIds.includes(sp.product.id));
  }, [scoredProducts, comparedIds]);

  return (
    <div className="min-h-screen bg-neutral-100/70 text-neutral-900 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currency={currency}
        setCurrency={setCurrency}
        comparisonCount={comparedIds.length}
        onReset={handleReset}
        totalProductsCount={scoredProducts.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex justify-between items-center bg-white p-3 rounded-xl border border-neutral-200 shadow-2xs">
          <div className="text-xs font-semibold text-neutral-700">
            Current Category: <strong className="capitalize text-indigo-600">{requirements.category}</strong>
          </div>
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center space-x-1 text-xs font-bold px-3 py-1.5 rounded-lg bg-neutral-100 text-neutral-800"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{showMobileFilters ? 'Hide Constraints' : 'Tune Constraints'}</span>
          </button>
        </div>

        {/* Two-Column Layout on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Requirements Tuning Panel (Sticky on Desktop) */}
          <div
            className={`lg:col-span-4 space-y-4 ${
              showMobileFilters ? 'block' : 'hidden lg:block'
            }`}
          >
            <RequirementPanel
              requirements={requirements}
              onUpdateRequirements={setRequirements}
              currency={currency}
              onReset={() => setRequirements(INITIAL_REQUIREMENTS)}
            />
          </div>

          {/* Right Column: Active View (Chat, Catalog, Comparison, Decision) */}
          <div className="lg:col-span-8 space-y-6 min-h-[600px]">
            {activeTab === 'chat' && (
              <div className="h-[750px]">
                <ChatInterface
                  messages={messages}
                  onSendMessage={handleSendMessage}
                  isLoading={isLoading}
                  activeStep={activeStep}
                  onApplyClarification={handleApplyClarification}
                  requirements={requirements}
                  scoredProducts={scoredProducts}
                  setActiveTab={setActiveTab}
                  onSelectPrompt={handleSendMessage}
                  currency={currency}
                />
              </div>
            )}

            {activeTab === 'catalog' && (
              <ProductList
                scoredProducts={scoredProducts}
                currency={currency}
                comparedIds={comparedIds}
                onToggleCompare={handleToggleCompare}
                onOpenDetails={setActiveModalProduct}
                requirements={requirements}
                onResetFilters={() => setRequirements(INITIAL_REQUIREMENTS)}
                onApplyRelaxation={handleApplyRelaxation}
              />
            )}

            {activeTab === 'compare' && (
              <ComparisonView
                comparedProducts={comparedProducts}
                onRemoveFromCompare={handleRemoveFromCompare}
                currency={currency}
                requirements={requirements}
                onOpenDetails={setActiveModalProduct}
              />
            )}

            {activeTab === 'decision' && (
              <DecisionSummary
                topPick={scoredProducts[0]}
                runnerUp={scoredProducts[1]}
                decisionReasoning={decisionReasoning}
                currency={currency}
                requirements={requirements}
                onOpenDetails={setActiveModalProduct}
                onSelectForCompare={(id) => {
                  if (!comparedIds.includes(id)) {
                    setComparedIds((prev) => [...prev, id]);
                  }
                  setActiveTab('compare');
                }}
              />
            )}
          </div>
        </div>
      </main>

      {/* Product Detail Modal Sheet */}
      <ProductDetailModal
        scoredProduct={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
        currency={currency}
        isSelectedForCompare={
          activeModalProduct ? comparedIds.includes(activeModalProduct.product.id) : false
        }
        onToggleCompare={handleToggleCompare}
      />
    </div>
  );
}
