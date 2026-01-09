
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar, { ViewMode } from './components/Sidebar';
import ResourceCard from './components/ResourceCard';
import AIAssistant from './components/AIAssistant';
import ResourceModal from './components/ResourceModal';
import ContributionModal from './components/ContributionModal';
import ServerHub from './components/ServerHub';
import Recommendations from './components/Recommendations';
import { Resource, ResourceType, Category } from './types';
import { MOCK_RESOURCES } from './constants';
import { Sparkles, ArrowRight, Zap, Shield, Globe, Layout, Heart, Clock, UserCheck, Server } from 'lucide-react';

const App: React.FC = () => {
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('uiforge_theme');
    return saved ? saved === 'dark' : true; 
  });

  // Navigation & Filtering State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<ResourceType | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('Browse');

  // Server-side / Mock Persistence State
  const [userResources, setUserResources] = useState<Resource[]>(() => {
    const saved = localStorage.getItem('uiforge_user_resources');
    return saved ? JSON.parse(saved) : [];
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('uiforge_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [recent, setRecent] = useState<string[]>(() => {
    const saved = localStorage.getItem('uiforge_recent');
    return saved ? JSON.parse(saved) : [];
  });

  // Combined Resource List
  const allResources = useMemo(() => [...userResources, ...MOCK_RESOURCES], [userResources]);

  // Modal State
  const [showAIModal, setShowAIModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  // Persistence & Theme Effects
  useEffect(() => {
    localStorage.setItem('uiforge_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('uiforge_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('uiforge_recent', JSON.stringify(recent));
  }, [recent]);

  useEffect(() => {
    localStorage.setItem('uiforge_user_resources', JSON.stringify(userResources));
  }, [userResources]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]);
  };

  const handleResourceClick = (resource: Resource) => {
    setSelectedResource(resource);
    setRecent(prev => {
      const filtered = prev.filter(id => id !== resource.id);
      return [resource.id, ...filtered].slice(0, 12);
    });
  };

  const handlePublishResource = (resource: Resource) => {
    setUserResources(prev => [resource, ...prev]);
  };

  const filteredResources = useMemo(() => {
    let base = allResources;

    if (viewMode === 'Favorites') {
      base = base.filter(res => favorites.includes(res.id));
    } else if (viewMode === 'Recent') {
      base = recent
        .map(id => base.find(r => r.id === id))
        .filter(Boolean) as Resource[];
    } else if (viewMode === 'My Contributions') {
      base = userResources;
    } else if (viewMode === 'Community') {
      // Show everything, maybe sorted differently
      base = allResources.sort((a, b) => b.id.localeCompare(a.id));
    }

    return base.filter(res => {
      const matchesSearch = res.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            res.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesType = (viewMode !== 'Browse' && viewMode !== 'My Contributions' && viewMode !== 'Community') || selectedType === 'All' || res.type === selectedType;
      const matchesCategory = (viewMode !== 'Browse' && viewMode !== 'My Contributions' && viewMode !== 'Community') || selectedCategory === 'All' || res.category === selectedCategory;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [searchTerm, selectedType, selectedCategory, viewMode, favorites, recent, allResources, userResources]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-colors duration-300">
      <Navbar 
        onSearch={setSearchTerm} 
        openAIModal={() => setShowAIModal(true)} 
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
      
      <div className="flex">
        <Sidebar 
          viewMode={viewMode}
          setViewMode={setViewMode}
          selectedType={selectedType} 
          setSelectedType={setSelectedType}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onOpenPublish={() => setShowPublishModal(true)}
        />
        
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          {viewMode === 'Backend Hub' ? (
            <ServerHub />
          ) : (
            <>
              {/* Hero Section */}
              {viewMode === 'Browse' && selectedType === 'All' && selectedCategory === 'All' && !searchTerm && (
                <>
                  <section className="mb-12 relative overflow-hidden rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 md:p-12 transition-colors">
                    <div className="relative z-10 max-w-2xl">
                      <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-3 py-1 rounded-full mb-6 uppercase tracking-wider">
                        <Sparkles size={12} />
                        New: Server-Side Sync Enabled
                      </div>
                      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
                        The ultimate <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500 dark:from-indigo-400 dark:to-violet-400">resource hub</span> for builders
                      </h1>
                      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                        Built with a robust Node.js backend to ensure high-performance access to curated assets. Share your creations or use our AI recommendations.
                      </p>
                      <div className="flex flex-wrap gap-4">
                        <button 
                          onClick={() => setShowPublishModal(true)}
                          className="bg-indigo-600 text-white dark:bg-white dark:text-slate-950 px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 dark:hover:bg-slate-200 transition-all shadow-lg shadow-indigo-600/20 dark:shadow-white/5"
                        >
                          Post a Resource
                          <ArrowRight size={18} />
                        </button>
                        <button 
                          onClick={() => setShowAIModal(true)}
                          className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-8 py-3 rounded-xl font-bold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center gap-2"
                        >
                          <Sparkles size={18} className="text-indigo-500 dark:text-indigo-400" />
                          AI Forge
                        </button>
                      </div>
                    </div>
                    
                    <div className="absolute top-0 right-0 w-1/3 h-full opacity-20 pointer-events-none hidden md:block">
                      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-indigo-600 rounded-full blur-[120px]"></div>
                      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-violet-600 rounded-full blur-[100px]"></div>
                    </div>
                  </section>
                  <Recommendations />
                </>
              )}

              {/* Resources Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    viewMode === 'Favorites' ? 'bg-pink-500/10 text-pink-500' :
                    viewMode === 'Recent' ? 'bg-amber-500/10 text-amber-500' :
                    viewMode === 'My Contributions' ? 'bg-emerald-500/10 text-emerald-500' :
                    viewMode === 'Community' ? 'bg-violet-500/10 text-violet-500' :
                    'bg-indigo-500/10 text-indigo-500'
                  }`}>
                    {viewMode === 'Favorites' ? <Heart size={24} /> : 
                     viewMode === 'Recent' ? <Clock size={24} /> : 
                     viewMode === 'My Contributions' ? <UserCheck size={24} /> :
                     viewMode === 'Community' ? <Globe size={24} /> :
                     <Layout size={24} />}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white capitalize">
                      {viewMode === 'Browse' ? (selectedType === 'All' ? 'Latest Resources' : `${selectedType}s`) : viewMode === 'Community' ? 'Community Feed' : viewMode}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">Showing {filteredResources.length} items</p>
                  </div>
                </div>
                
                <div className="flex gap-2 w-full sm:w-auto">
                  <select className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full sm:w-auto transition-colors">
                    <option>Newest First</option>
                    <option>Trending</option>
                    <option>Premium Only</option>
                    <option>Free Only</option>
                  </select>
                </div>
              </div>

              {/* Resource Grid */}
              {filteredResources.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredResources.map(res => (
                    <ResourceCard 
                      key={res.id} 
                      resource={res} 
                      onClick={handleResourceClick}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <div className="w-16 h-16 bg-slate-100 dark:bg-slate-900 rounded-full flex items-center justify-center text-slate-400 dark:text-slate-700 mb-4">
                    <Zap size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No resources found</h3>
                  <p className="text-slate-500 max-w-xs mb-6">
                    {viewMode === 'Favorites' ? "You haven't favorited any resources yet." : 
                     viewMode === 'Recent' ? "You haven't viewed any resources recently." :
                     viewMode === 'My Contributions' ? "You haven't posted any resources yet. Start by sharing your designs!" :
                     "We couldn't find anything matching your search."}
                  </p>
                  <button 
                    onClick={() => {
                      if (viewMode === 'My Contributions') setShowPublishModal(true);
                      else { setViewMode('Browse'); setSelectedType('All'); setSelectedCategory('All'); setSearchTerm(''); }
                    }}
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 font-semibold text-sm underline underline-offset-4"
                  >
                    {viewMode === 'My Contributions' ? 'Publish First Resource' : 'Back to All Resources'}
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {showAIModal && <AIAssistant onClose={() => setShowAIModal(false)} />}
      
      {showPublishModal && (
        <ContributionModal 
          onClose={() => setShowPublishModal(false)} 
          onPublish={handlePublishResource} 
        />
      )}
      
      {selectedResource && (
        <ResourceModal 
          resource={selectedResource} 
          isFavorite={favorites.includes(selectedResource.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setSelectedResource(null)}
        />
      )}

      <footer className="border-t border-slate-200 dark:border-slate-900 mt-20 bg-slate-50 dark:bg-slate-950 py-12 px-6 transition-colors">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                <Layout size={18} />
              </div>
              <span className="text-lg font-bold text-slate-900 dark:text-white">UIForge</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Premium UI resources for the modern developer. Powered by Node.js and AI.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Platform</h4>
            <ul className="text-sm text-slate-500 space-y-2">
              <li className="hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors">Templates</li>
              <li className="hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors">Components</li>
              <li className="hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors">Icons</li>
              <li className="hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors">Freebies</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Backend</h4>
            <ul className="text-sm text-slate-500 space-y-2">
              <li 
                onClick={() => setViewMode('Backend Hub')}
                className="hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors"
              >
                System Status
              </li>
              <li className="hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors">API Docs</li>
              <li className="hover:text-indigo-600 dark:hover:text-white cursor-pointer transition-colors">Webhooks</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-4">Stay Inspired</h4>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none transition-colors" />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-500 transition-colors">Join</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
