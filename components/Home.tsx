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
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 relative overflow-y-auto">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl w-full z-10 flex flex-col items-center text-center space-y-12 mt-10">
        
        {/* Hero */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-xs text-blue-400 font-medium">
                <Sparkles size={12} />
                <span>AI-Powered Universal Learning</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
                What do you want to <br/> learn today?
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                Explore any subject with interactive knowledge maps and instantly generate personalized AI courses tailored to your goals.
            </p>
        </motion.div>

        {/* Search */}
        <motion.form 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearch}
            className="w-full max-w-2xl relative group"
        >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative flex items-center bg-slate-900 border border-slate-700 rounded-xl overflow-hidden shadow-2xl">
                <div className="pl-6 text-slate-400">
                    <Search size={24} />
                </div>
                <input 
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search any topic (e.g. Quantum Physics, Pottery, SEO)..."
                    className="w-full bg-transparent py-5 px-4 text-lg text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button 
                    type="submit"
                    className="mr-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg transition-colors"
                >
                    Generate
                </button>
            </div>
        </motion.form>

        {/* Categories */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full"
        >
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-6">Explore Categories</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {categories.map((cat) => (
                    <button 
                        key={cat.id}
                        onClick={() => {
                            // Filter logic would go here, for now just go to graph
                            setAppView('graph');
                        }}
                        className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800 hover:border-slate-600 transition-all group"
                    >
                        <span className="text-2xl grayscale group-hover:grayscale-0 transition-all">{cat.icon}</span>
                        <span className="text-sm font-medium text-slate-300 group-hover:text-white">{cat.label}</span>
                    </button>
                ))}
            </div>
        </motion.div>

        {/* Trending */}
        <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.3 }}
             className="flex flex-wrap items-center justify-center gap-4 pb-12"
        >
            <div className="flex items-center gap-2 text-slate-500 text-sm font-medium">
                <TrendingUp size={16} />
                <span>Trending Now:</span>
            </div>
            {trending.map((t, i) => (
                <button 
                    key={i}
                    onClick={() => startCourseGeneration(t)}
                    className="px-4 py-1.5 rounded-full bg-slate-800/50 border border-slate-700 text-sm text-slate-300 hover:text-blue-400 hover:border-blue-500/50 transition-colors"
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
