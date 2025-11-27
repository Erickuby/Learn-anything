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
        <header className="fixed top-0 left-0 w-full h-16 bg-background/80 backdrop-blur-md border-b border-white/5 z-40 flex items-center justify-between px-6">

            {/* Logo & Nav */}
            <div className="flex items-center gap-8">
                <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setView('home')}>
                    <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold group-hover:bg-primary group-hover:text-black transition-all duration-300">
                        LA
                    </div>
                    <span className="text-lg font-bold font-display tracking-tight text-white hidden md:block">
                        Learn<span className="text-primary">AI</span>
                    </span>
                </div>

                <nav className="hidden md:flex items-center gap-1 bg-surface/50 p-1 rounded-lg border border-white/5">
                    <button
                        onClick={() => setView('home')}
                        className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${currentView === 'home' ? 'bg-white/10 text-white' : 'text-textMuted hover:text-white'}`}
                    >
                        Home
                    </button>
                    <button
                        onClick={() => setView('graph')}
                        className={`px-3 py-1.5 rounded text-sm font-medium transition-colors flex items-center gap-2 ${currentView === 'graph' ? 'bg-white/10 text-white' : 'text-textMuted hover:text-white'}`}
                    >
                        <Map size={14} />
                        Graph
                    </button>
                </nav>
            </div>

            {/* Search Bar (Only visible in Graph view usually, but good to have) */}
            <div className="relative max-w-md w-full mx-4 hidden md:block">
                <div className="relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-textMuted group-focus-within:text-primary transition-colors" size={16} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                        placeholder="Search graph..."
                        className="w-full bg-surface border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm text-white placeholder:text-textMuted/50 focus:outline-none focus:border-primary/50 transition-all"
                    />
                </div>
                <AnimatePresence>
                    {isFocused && filteredTopics.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="absolute top-full left-0 w-full mt-2 bg-surface border border-white/10 rounded-lg shadow-xl overflow-hidden py-1 z-50"
                        >
                            {filteredTopics.map(topic => (
                                <button
                                    key={topic.id}
                                    onClick={() => handleSelect(topic.id)}
                                    className="w-full text-left px-4 py-2 hover:bg-white/5 transition-colors text-sm text-textMuted hover:text-primary"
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
                    onClick={() => setView('course-wizard')}
                    className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-primary/10 hover:bg-primary hover:text-black border border-primary/20 text-primary text-sm font-medium rounded-lg transition-all"
                >
                    <Plus size={16} />
                    New Course
                </button>
                <div className="h-8 w-8 rounded-full bg-surface border border-white/10 flex items-center justify-center text-xs font-medium text-textMuted">
                    JD
                </div>
            </div>
        </header>
    );
};

export default Header;
