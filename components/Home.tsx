import React, { useState } from 'react';
import { Search, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { motion } from 'framer-motion';
import { CATEGORY_COLORS } from '../constants';

const Home = () => {
    const { setView, startCourseGeneration, setView: setAppView } = useStore();
    const [searchInput, setSearchInput] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchInput.trim()) {
            startCourseGeneration(searchInput);
        }
    };

    const categories = [
        { id: 'sciences', label: 'Sciences', icon: '🧬' },
        { id: 'technology', label: 'Technology', icon: '💻' },
        { id: 'creative', label: 'Creative Arts', icon: '🎨' },
        { id: 'business', label: 'Business', icon: '💼' },
        { id: 'languages', label: 'Languages', icon: '🌍' },
        { id: 'lifestyle', label: 'Lifestyle', icon: '🧘' },
    ];

    const trending = [
        "Machine Learning", "Digital Photography", "Personal Finance", "Spanish Basics"
    ];

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative overflow-y-auto bg-background">

            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[150px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-900/10 rounded-full blur-[150px]" />
            </div>

            <div className="max-w-5xl w-full z-10 flex flex-col items-center text-center space-y-16 mt-10">

                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surfaceHighlight border border-white/10 text-xs text-primary font-medium tracking-wide uppercase shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                        <Sparkles size={12} />
                        <span>AI-Powered Universal Learning</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-display font-extrabold tracking-tight text-white leading-[1.1]">
                        Master <span className="text-gradient-gold">Anything</span> <br />
                        <span className="text-white/40">in Seconds.</span>
                    </h1>
                    <p className="text-xl text-textMuted max-w-2xl mx-auto font-light leading-relaxed">
                        Generate interactive roadmaps and personalized courses for any topic instantly.
                    </p>
                </motion.div>

                {/* Search */}
                <motion.form
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    onSubmit={handleSearch}
                    className="w-full max-w-2xl relative group"
                >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-purple-600/50 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000"></div>
                    <div className="relative flex items-center bg-surface border border-white/10 rounded-xl overflow-hidden shadow-2xl transition-all group-hover:border-primary/30">
                        <div className="pl-6 text-textMuted group-focus-within:text-primary transition-colors">
                            <Search size={24} />
                        </div>
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="What do you want to learn? (e.g. Astrophysics, Python, Origami)..."
                            className="w-full bg-transparent py-6 px-4 text-xl text-white placeholder:text-white/20 focus:outline-none font-display"
                        />
                        <button
                            type="submit"
                            className="mr-2 px-8 py-3 bg-gradient-to-r from-primary to-amber-500 text-white font-bold rounded-lg hover:to-amber-400 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)]"
                        >
                            Generate <ArrowRight size={18} />
                        </button>
                    </div>
                </motion.form>

                {/* Categories */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="w-full"
                >
                    <p className="text-xs font-bold text-textMuted uppercase tracking-[0.2em] mb-8">Explore Categories</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => {
                                    setAppView('graph');
                                }}
                                className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/30 hover:bg-surfaceHighlight transition-all group hover:-translate-y-1 duration-300"
                            >
                                <span className="text-3xl filter grayscale group-hover:grayscale-0 transition-all duration-300">{cat.icon}</span>
                                <span className="text-sm font-medium text-textMuted group-hover:text-white transition-colors">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Trending */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-wrap items-center justify-center gap-4 pb-12"
                >
                    <div className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider">
                        <TrendingUp size={14} />
                        <span>Trending:</span>
                    </div>
                    {trending.map((t, i) => (
                        <button
                            key={i}
                            onClick={() => startCourseGeneration(t)}
                            className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-textMuted hover:text-primary hover:border-primary/50 transition-all hover:bg-white/10"
                        >
                            {t}
                        </button>
                    ))}
                </motion.div>

            </div>
        </div>
    );
};

export default Home;
