import React, { useState } from 'react';
import { Search, User, Menu, Plus, LayoutGrid, Map } from 'lucide-react';
import { useStore } from '../store';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const { topics, selectTopic, setView, currentView } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Simple client-side search for graph nodes
  const filteredTopics = searchTerm 
    ? topics.filter(t => t.label.toLowerCase().includes(searchTerm.toLowerCase()))
    : [];

  const handleSelect = (id: string) => {
    selectTopic(id); // This switches to graph view
    setSearchTerm('');
    setIsFocused(false);
  };

  if (currentView === 'home' || currentView === 'course-wizard') return null;

  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-40 flex items-center justify-between px-6">
      
      {/* Logo & Nav */}
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                LA
            </div>
            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300 hidden md:block">
                LearnAI
            </span>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-slate-800/50 p-1 rounded-lg border border-slate-700/50">
            <button 
                onClick={() => setView('home')}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${currentView === 'home' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
            >
                Home
            </button>
            <button 
                onClick={() => setView('graph')}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors flex items-center gap-2 ${currentView === 'graph' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
            >
                <Map size={14} />
                Graph
            </button>
        </nav>
      </div>

      {/* Search Bar (Only visible in Graph view usually, but good to have) */}
      <div className="relative max-w-md w-full mx-4 hidden md:block">
        <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400 transition-colors" size={16} />
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setTimeout(() => setIsFocused(false), 200)} 
                placeholder="Search graph..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 transition-all"
            />
        </div>
        <AnimatePresence>
            {isFocused && filteredTopics.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute top-full left-0 w-full mt-2 bg-slate-900 border border-slate-800 rounded-lg shadow-xl overflow-hidden py-1"
                >
                    {filteredTopics.map(topic => (
                        <button
                            key={topic.id}
                            onClick={() => handleSelect(topic.id)}
                            className="w-full text-left px-4 py-2 hover:bg-slate-800 transition-colors text-sm text-slate-300"
                        >
                            {topic.label}
                        </button>
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <button 
            onClick={() => setView('course-wizard')} // Needs params, handled by making wizard allow empty params start? Or just home
            className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors"
        >
            <Plus size={16} />
            New Course
        </button>
        <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-medium text-slate-400">
            JD
        </div>
      </div>
    </header>
  );
};

export default Header;
