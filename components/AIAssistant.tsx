
import React, { useState } from 'react';
import { X, Sparkles, Copy, Check, RotateCcw, Zap } from 'lucide-react';
import { generateComponent } from '../services/gemini';

interface AIAssistantProps {
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError(null);
    try {
      const code = await generateComponent(prompt);
      setGeneratedCode(code);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (generatedCode) {
      navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      <div className="relative bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <div>
              <h2 className="font-bold text-white">AI UI Forge</h2>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Experimental</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {!generatedCode ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-20 h-20 bg-slate-800/50 rounded-3xl flex items-center justify-center text-slate-600 mb-6 animate-pulse">
                <Zap size={40} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Generate anything you imagine</h3>
              <p className="text-slate-400 max-w-md mb-8">
                Describe the UI component you need (e.g., "A modern multi-step signup form with dark mode glassmorphism") and our AI will build it for you.
              </p>
              
              <div className="w-full max-w-xl space-y-4">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your component..."
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[120px] resize-none"
                />
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-xl shadow-indigo-600/20"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Forging Component...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Generate Component
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-300">Generated Component</h3>
                <div className="flex gap-2">
                  <button 
                    onClick={() => { setGeneratedCode(null); setPrompt(''); }}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-400 hover:text-white transition-colors"
                  >
                    <RotateCcw size={14} />
                    Reset
                  </button>
                  <button 
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-all"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? 'Copied!' : 'Copy Code'}
                  </button>
                </div>
              </div>
              
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 overflow-x-auto">
                <pre className="text-indigo-400 text-sm font-mono whitespace-pre-wrap">
                  <code>{generatedCode}</code>
                </pre>
              </div>

              <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
                <h4 className="text-sm font-semibold text-slate-300 mb-2">How to use:</h4>
                <ul className="text-sm text-slate-400 space-y-2 list-disc pl-4">
                  <li>Ensure you have <strong>Tailwind CSS</strong> installed in your project.</li>
                  <li>Copy the code and paste it into a new React component file.</li>
                  <li>Add any missing icons (the generator uses standard Lucide-style names).</li>
                </ul>
              </div>
            </div>
          )}
          {error && (
            <div className="mt-4 p-4 bg-red-900/20 border border-red-900/50 text-red-400 rounded-xl text-sm">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
