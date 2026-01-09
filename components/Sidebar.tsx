
import React from 'react';
import { 
  Home, 
  Layers, 
  Box, 
  Palette, 
  BookOpen, 
  Heart, 
  Clock,
  Filter,
  PlusCircle,
  UserCheck,
  Globe,
  Server
} from 'lucide-react';
import { ResourceType, Category } from '../types';
import { CATEGORIES, RESOURCE_TYPES } from '../constants';

export type ViewMode = 'Browse' | 'Favorites' | 'Recent' | 'My Contributions' | 'Community' | 'Backend Hub';

interface SidebarProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  selectedType: ResourceType | 'All';
  setSelectedType: (type: ResourceType | 'All') => void;
  selectedCategory: Category | 'All';
  setSelectedCategory: (cat: Category | 'All') => void;
  onOpenPublish: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  viewMode,
  setViewMode,
  selectedType, 
  setSelectedType, 
  selectedCategory, 
  setSelectedCategory,
  onOpenPublish
}) => {
  const browseItems = [
    { label: 'All', icon: Home, value: 'All' },
    ...RESOURCE_TYPES.map(type => ({
      label: type,
      icon: type === ResourceType.TEMPLATE ? Layers : 
            type === ResourceType.COMPONENT ? Box :
            type === ResourceType.ASSET ? Palette : BookOpen,
      value: type
    }))
  ];

  const handleBrowseClick = (val: ResourceType | 'All') => {
    setViewMode('Browse');
    setSelectedType(val);
  };

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 h-[calc(100vh-73px)] sticky top-[73px] overflow-y-auto custom-scrollbar bg-slate-50/50 dark:bg-slate-950/30 p-4 shrink-0 hidden lg:block transition-colors">
      
      <div className="mb-6">
        <button 
          onClick={onOpenPublish}
          className="w-full flex items-center justify-center gap-2 bg-indigo-600 dark:bg-indigo-600 hover:bg-indigo-700 dark:hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98] group"
        >
          <PlusCircle size={18} className="group-hover:rotate-90 transition-transform duration-300" />
          Publish Resource
        </button>
      </div>

      <div className="mb-8">
        <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 px-2">Discover</h3>
        <div className="space-y-1">
          <button
              onClick={() => setViewMode('Community')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                viewMode === 'Community'
                ? 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 font-medium' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <Globe size={18} />
              Community Feed
            </button>
          {browseItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleBrowseClick(item.value as ResourceType | 'All')}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                viewMode === 'Browse' && selectedType === item.value
                ? 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400 font-medium' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <div className="flex items-center justify-between px-2 mb-4">
          <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Categories</h3>
          <Filter size={14} className="text-slate-400 dark:text-slate-600" />
        </div>
        <div className="space-y-1 max-h-[200px] overflow-y-auto custom-scrollbar pr-1">
          <button
            onClick={() => { setViewMode('Browse'); setSelectedCategory('All'); }}
            className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-all ${
              viewMode === 'Browse' && selectedCategory === 'All' 
              ? 'text-indigo-600 dark:text-indigo-400 font-medium' 
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setViewMode('Browse'); setSelectedCategory(cat); }}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-sm transition-all ${
                viewMode === 'Browse' && selectedCategory === cat 
                ? 'text-indigo-600 dark:text-indigo-400 font-medium' 
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 px-2">Manage</h3>
        <div className="space-y-1">
          <button 
            onClick={() => setViewMode('My Contributions')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
              viewMode === 'My Contributions'
              ? 'bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 font-medium'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
          >
            <UserCheck size={18} />
            My Dashboard
          </button>
          <button 
            onClick={() => setViewMode('Backend Hub')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
              viewMode === 'Backend Hub'
              ? 'bg-slate-900/10 dark:bg-slate-100/10 text-slate-900 dark:text-white font-medium'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
          >
            <Server size={18} />
            Backend Hub
          </button>
          <button 
            onClick={() => setViewMode('Favorites')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
              viewMode === 'Favorites'
              ? 'bg-pink-600/10 text-pink-600 dark:text-pink-400 font-medium'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
          >
            <Heart size={18} />
            Favorites
          </button>
          <button 
            onClick={() => setViewMode('Recent')}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
              viewMode === 'Recent'
              ? 'bg-amber-600/10 text-amber-600 dark:text-amber-400 font-medium'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/50'
            }`}
          >
            <Clock size={18} />
            History
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
