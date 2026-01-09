
import React, { useState } from 'react';
import { X, Heart, Download, Copy, Check, ExternalLink, Share2, Code } from 'lucide-react';
import { Resource } from '../types';

interface ResourceModalProps {
  resource: Resource;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

const ResourceModal: React.FC<ResourceModalProps> = ({ resource, isFavorite, onToggleFavorite, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (resource.code) {
      navigator.clipboard.writeText(resource.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-slate-900 border border-slate-800 w-full max-w-5xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-slate-800/50 hover:bg-slate-700 text-white rounded-full transition-colors">
          <X size={20} />
        </button>

        {/* Preview Area */}
        <div className="w-full md:w-3/5 bg-slate-950 flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-slate-800 overflow-y-auto custom-scrollbar">
          <div className="w-full h-full flex flex-col items-center">
             <img 
              src={resource.thumbnail} 
              alt={resource.title} 
              className="w-full rounded-xl shadow-2xl object-cover mb-6"
            />
            {resource.code && (
              <div className="w-full bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-800/50 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Code size={14} className="text-indigo-400" />
                    <span className="text-xs font-mono text-slate-300">Snippet</span>
                  </div>
                  <button onClick={handleCopyCode} className="text-slate-400 hover:text-white transition-colors">
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                  </button>
                </div>
                <div className="p-4 overflow-x-auto">
                  <pre className="text-sm font-mono text-indigo-300 whitespace-pre-wrap">
                    <code>{resource.code}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info Area */}
        <div className="w-full md:w-2/5 p-8 overflow-y-auto custom-scrollbar flex flex-col">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-2">
            <span>{resource.type}</span>
            <span>•</span>
            <span>{resource.category}</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 leading-tight">{resource.title}</h2>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-xs font-bold">
                {resource.author[0]}
              </div>
              <span className="text-sm text-slate-400">By {resource.author}</span>
            </div>
          </div>

          <p className="text-slate-400 mb-8 leading-relaxed">
            {resource.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-8">
            {resource.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-800 text-slate-400 text-xs rounded-full border border-slate-700">
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-auto space-y-4">
            <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Price</p>
                <p className="text-2xl font-bold text-white">{resource.isPremium ? `$${resource.price}` : 'Free'}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => onToggleFavorite(resource.id)}
                  className={`p-3 rounded-xl border transition-all ${
                    isFavorite 
                    ? 'bg-pink-500/10 border-pink-500/50 text-pink-500' 
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
                <button className="p-3 bg-slate-800 border border-slate-700 text-slate-400 rounded-xl hover:text-white transition-all">
                  <Share2 size={20} />
                </button>
              </div>
            </div>
            
            <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98]">
              <Download size={20} />
              {resource.isPremium ? 'Purchase Access' : 'Download Now'}
            </button>
            <p className="text-center text-[10px] text-slate-500">
              By downloading, you agree to our standard commercial license.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceModal;
