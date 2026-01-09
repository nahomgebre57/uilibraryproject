
import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight, Lightbulb } from 'lucide-react';
import { suggestResources } from '../services/gemini';

const Recommendations: React.FC = () => {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSuggestion = async () => {
      try {
        const text = await suggestResources("modern minimalist web design");
        setSuggestion(text);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSuggestion();
  }, []);

  if (isLoading) return null;

  return (
    <div className="mb-12 bg-gradient-to-r from-violet-600/5 to-indigo-600/5 border border-indigo-500/10 rounded-3xl p-6 relative overflow-hidden">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
        <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center text-indigo-500 shadow-sm shrink-0 border border-slate-100 dark:border-slate-800">
          <Lightbulb size={28} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-widest">AI Recommendation</span>
            <Sparkles size={12} className="text-indigo-400" />
          </div>
          <div className="prose prose-sm dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed italic">
            {suggestion || "Try searching for specific frameworks like 'Next.js' or 'Tailwind' for tailored results."}
          </div>
        </div>
        <button className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm group shrink-0">
          Explore Trends
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="absolute top-0 right-0 p-2 opacity-10">
        <Sparkles size={100} className="text-indigo-500" />
      </div>
    </div>
  );
};

export default Recommendations;
