
import React from 'react';
import { ExternalLink, Heart, Download } from 'lucide-react';
import { Resource } from '../types';

interface ResourceCardProps {
  resource: Resource;
  onClick: (resource: Resource) => void;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ resource, onClick }) => {
  return (
    <div 
      className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden hover:border-indigo-300 dark:hover:border-slate-600 transition-all cursor-pointer shadow-sm hover:shadow-xl dark:hover:shadow-indigo-500/10 flex flex-col"
      onClick={() => onClick(resource)}
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={resource.thumbnail} 
          alt={resource.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          {resource.isPremium && (
            <span className="bg-amber-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              Premium
            </span>
          )}
          <span className="bg-slate-900/80 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-0.5 rounded-full border border-white/10 uppercase">
            {resource.type}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <div className="flex gap-2 w-full">
            <button className="flex-1 bg-white text-slate-950 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors">
              <Download size={14} />
              Download
            </button>
            <button className="bg-slate-800 text-white p-1.5 rounded-lg hover:bg-slate-700 transition-colors border border-slate-700">
              <Heart size={14} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">{resource.title}</h3>
          {resource.isPremium && (
            <span className="text-amber-600 dark:text-amber-400 font-bold text-sm">${resource.price}</span>
          )}
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 flex-1">
          {resource.description}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700"></div>
            <span className="text-xs text-slate-500">{resource.author}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 dark:text-slate-600">
            <ExternalLink size={14} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
