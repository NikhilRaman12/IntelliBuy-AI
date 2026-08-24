import React, { useState, useRef, useEffect } from 'react';
import { 
  ChatMessage, 
  ExtractedRequirements, 
  ClarificationQuestion, 
  Currency,
  ScoredProduct,
  ActiveTab
} from '../types';
import { 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Scale, 
  Award, 
  RefreshCw,
  HelpCircle,
  ShieldAlert
} from 'lucide-react';
import { QuickPrompts } from './QuickPrompts';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  activeStep: string;
  onApplyClarification: (questionId: string, value: string, label: string) => void;
  requirements: ExtractedRequirements;
  scoredProducts: ScoredProduct[];
  setActiveTab: (tab: ActiveTab) => void;
  onSelectPrompt: (promptText: string) => void;
  currency: Currency;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  onSendMessage,
  isLoading,
  activeStep,
  onApplyClarification,
  requirements,
  scoredProducts,
  setActiveTab,
  onSelectPrompt,
  currency,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, activeStep]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const topScored = scoredProducts[0];

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-neutral-200/90 shadow-xs overflow-hidden">
      {/* Chat Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="py-6 space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto shadow-2xs">
                <Sparkles className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-neutral-900">
                What are you looking to buy today?
              </h2>
              <p className="text-sm text-neutral-500">
                State your target budget, use case, preferred brand, or specifications in plain natural language.
              </p>
            </div>

            {/* Quick Starter Prompts */}
            <div className="pt-2">
              <QuickPrompts onSelectPrompt={onSelectPrompt} />
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex space-x-3 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender !== 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 sm:p-5 text-sm ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-xs shadow-xs'
                      : 'bg-neutral-50 text-neutral-800 border border-neutral-200/90 rounded-tl-xs space-y-3'
                  }`}
                >
                  {/* Markdown / Text */}
                  <div className="whitespace-pre-wrap leading-relaxed">
                    {msg.text}
                  </div>

                  {/* Conflicting Constraints Callout */}
                  {msg.extractedRequirements?.hasConflicts && msg.extractedRequirements?.conflictDescription && (
                    <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-start space-x-2">
                      <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold block mb-0.5">Market & Spec Constraint Notice:</span>
                        <p className="text-amber-800">{msg.extractedRequirements.conflictDescription}</p>
                      </div>
                    </div>
                  )}

                  {/* Clarification Questions Cards */}
                  {msg.clarifications && msg.clarifications.length > 0 && (
                    <div className="pt-2 space-y-3 border-t border-neutral-200/80">
                      {msg.clarifications.map((q) => (
                        <div key={q.id} className="bg-white p-3.5 rounded-xl border border-indigo-200/80 shadow-2xs space-y-2">
                          <div className="flex items-center space-x-1.5 text-indigo-900 font-semibold text-xs">
                            <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
                            <span>{q.question}</span>
                          </div>
                          {q.context && (
                            <p className="text-[11px] text-neutral-500">{q.context}</p>
                          )}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {q.options.map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => onApplyClarification(q.id, opt.value, opt.label)}
                                className="text-left px-3 py-1.5 rounded-lg bg-indigo-50/70 hover:bg-indigo-600 hover:text-white text-indigo-800 border border-indigo-200 text-xs font-medium transition-all cursor-pointer flex flex-col group"
                              >
                                <span className="font-semibold group-hover:text-white">{opt.label}</span>
                                {opt.impact && (
                                  <span className="text-[10px] text-indigo-600/80 group-hover:text-indigo-100">{opt.impact}</span>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Action Shortcuts for Top Decision */}
                  {msg.sender === 'agent' && topScored && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      <button
                        onClick={() => setActiveTab('decision')}
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 hover:text-indigo-600 transition-all cursor-pointer shadow-2xs"
                      >
                        <Award className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Why #{topScored.product.name.split(' ')[0]} Wins</span>
                      </button>

                      <button
                        onClick={() => setActiveTab('catalog')}
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-white border border-neutral-200 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 hover:text-indigo-600 transition-all cursor-pointer shadow-2xs"
                      >
                        <span>View All {scoredProducts.length} Ranked Picks</span>
                        <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                      </button>
                    </div>
                  )}
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-neutral-200 text-neutral-700 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Reasoning / Multi-Stage Loading Indicator */}
            {isLoading && (
              <div className="flex space-x-3 items-start">
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-2xs animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-2 max-w-md">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-700">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>{activeStep || 'Evaluating catalog & scoring constraints...'}</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full animate-indeterminate" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Form Footer */}
      <div className="p-3 sm:p-4 bg-neutral-50/80 border-t border-neutral-200">
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <input
            type="text"
            id="chat-input-field"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask in natural language (e.g. "Laptop under ₹60k for data science" or "ANC headphones under $200")...`}
            disabled={isLoading}
            className="flex-1 bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-2xs disabled:bg-neutral-100"
          />
          <button
            type="submit"
            id="btn-send-chat"
            disabled={!input.trim() || isLoading}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-neutral-300 text-white font-semibold text-sm transition-all shadow-xs cursor-pointer flex items-center space-x-1.5 disabled:cursor-not-allowed"
          >
            <span>Ask</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
