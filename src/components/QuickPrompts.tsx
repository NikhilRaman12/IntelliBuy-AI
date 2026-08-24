import React from 'react';
import { Laptop, Headphones, Smartphone, Monitor, Keyboard, Watch, AlertTriangle, Sparkles } from 'lucide-react';

interface QuickPromptsProps {
  onSelectPrompt: (promptText: string) => void;
}

export const QuickPrompts: React.FC<QuickPromptsProps> = ({ onSelectPrompt }) => {
  const prompts = [
    {
      icon: Laptop,
      badge: 'Data Science & Code',
      text: 'Find me the best laptop under ₹60,000 for data science',
      highlightColor: 'bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-300',
    },
    {
      icon: Headphones,
      badge: 'Travel & ANC',
      text: 'Noise cancelling headphones for long flights under $200 with all-day battery',
      highlightColor: 'bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-300',
    },
    {
      icon: Smartphone,
      badge: 'Flagship Camera',
      text: 'Best camera smartphone under $500 with clean OS and long software support',
      highlightColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-300',
    },
    {
      icon: Monitor,
      badge: 'Mac & Productivity',
      text: '4K monitor under ₹30,000 for Mac coding with 90W USB-C single cable charging',
      highlightColor: 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-300',
    },
    {
      icon: Keyboard,
      badge: 'Developer Setup',
      text: 'Wireless mechanical keyboard for Mac and Windows under ₹8,000 with hot-swap',
      highlightColor: 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:border-indigo-300',
    },
    {
      icon: AlertTriangle,
      badge: 'Constraint Conflict Test',
      text: 'Find me a brand-new MacBook Pro with 32GB RAM under ₹40,000',
      highlightColor: 'bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-300',
    },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center space-x-2 mb-3">
        <Sparkles className="w-4 h-4 text-indigo-600" />
        <span className="text-xs font-bold uppercase tracking-wider text-neutral-600">
          Try Natural Language Scenarios
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {prompts.map((p, idx) => {
          const Icon = p.icon;
          return (
            <button
              key={idx}
              id={`quick-prompt-${idx}`}
              onClick={() => onSelectPrompt(p.text)}
              className={`text-left p-3 rounded-xl border transition-all duration-150 hover:shadow-sm cursor-pointer group flex flex-col justify-between ${p.highlightColor}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/80 border border-current">
                  {p.badge}
                </span>
                <Icon className="w-4 h-4 opacity-70 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-xs font-medium text-neutral-800 line-clamp-2">
                "{p.text}"
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
