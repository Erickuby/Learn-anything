import React, { useState, useEffect, useRef } from 'react';
import { X, Book, Video, GraduationCap, Globe, Clock, ThumbsUp, Sparkles, Send, ExternalLink, Bot, PlayCircle, Loader2 } from 'lucide-react';
import { useStore } from '../store';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { chatWithTutor, suggestResources } from '../services/gemini';
import { Resource } from '../types';

const Sidebar = () => {
  const { 
    topics, 
    selectedTopicId, 
    selectTopic, 
    chatHistory, 
    addChatMessage,
    addTopicResource,
    startCourseGeneration
  } = useStore();
  
  const [activeTab, setActiveTab] = useState<'resources' | 'ai'>('resources');
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingResources, setIsGeneratingResources] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const topic = topics.find(t => t.id === selectedTopicId);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, activeTab]);

  if (!selectedTopicId || !topic) return null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now().toString(), role: 'user' as const, text: input, timestamp: Date.now() };
    addChatMessage(userMsg);
    setInput('');
    setIsLoading(true);

    const responseText = await chatWithTutor(chatHistory, input, topic);
    
    const botMsg = { id: (Date.now() + 1).toString(), role: 'model' as const, text: responseText, timestamp: Date.now() };
    addChatMessage(botMsg);
    setIsLoading(false);
  };

  const handleGenerateResources = async () => {
    setIsGeneratingResources(true);
    const newResources = await suggestResources(topic.label);
    if (newResources && Array.isArray(newResources)) {
        newResources.forEach((r: any, idx: number) => {
            const res: Resource = {
                id: `gen-${Date.now()}-${idx}`,
                title: r.title || 'Unknown Resource',
                url: r.url || '#',
                description: r.description || '',
                type: (r.type as any) || 'article',
                difficulty: topic.difficulty,
                upvotes: 0
            };
            addTopicResource(topic.id, res);
        });
    }
    setIsGeneratingResources(false);
  };

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-16 h-[calc(100vh-64px)] w-[450px] bg-slate-900 border-l border-slate-800 shadow-2xl z-30 flex flex-col"
    >
      {/* Header */}
      <div className="p-6 border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="flex justify-between items-start mb-4">
            <div>
                <span className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider rounded-md mb-2 inline-block bg-slate-800 text-slate-400">
                    {topic.category} • {topic.difficulty}
                </span>
                <h2 className="text-2xl font-bold text-slate-100">{topic.label}</h2>
            </div>
            <button 
                onClick={() => selectTopic(null)} 
                className="p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
                <X size={24} />
            </button>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">{topic.description}</p>
        
        <button 
            onClick={() => startCourseGeneration(topic.label)}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
        >
            <Sparkles size={16} />
            Generate Full Course with AI
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800">
        <button
          onClick={() => setActiveTab('resources')}
          className={clsx(
            "flex-1 py-3 text-sm font-medium transition-colors relative",
            activeTab === 'resources' ? "text-blue-400" : "text-slate-400 hover:text-slate-200"
          )}
        >
          Curated Resources
          {activeTab === 'resources' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-400" />
          )}
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={clsx(
            "flex-1 py-3 text-sm font-medium transition-colors relative flex items-center justify-center gap-2",
            activeTab === 'ai' ? "text-purple-400" : "text-slate-400 hover:text-slate-200"
          )}
        >
          <Bot size={16} />
          AI Tutor
          {activeTab === 'ai' && (
            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-400" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-slate-900/30 p-4">
        <AnimatePresence mode="wait">
          {activeTab === 'resources' ? (
            <motion.div 
                key="resources"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
            >
              {topic.resources.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <Book size={48} className="mx-auto mb-3 opacity-20" />
                  <p>No resources curated yet.</p>
                  <button 
                    onClick={handleGenerateResources}
                    disabled={isGeneratingResources}
                    className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2 mx-auto disabled:opacity-50"
                  >
                    {isGeneratingResources ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
                    Suggest Resources
                  </button>
                </div>
              ) : (
                topic.resources.map((resource) => (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block group p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-blue-500/50 hover:bg-slate-800 transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">{resource.title}</h3>
                        <ExternalLink size={14} className="opacity-50" />
                    </div>
                    <p className="text-sm text-slate-400 mb-3 line-clamp-2">{resource.description}</p>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="capitalize bg-slate-700 px-2 py-0.5 rounded text-slate-300">{resource.type}</span>
                        <div className="flex items-center gap-1">
                            <ThumbsUp size={12} />
                            {resource.upvotes}
                        </div>
                    </div>
                  </a>
                ))
              )}
            </motion.div>
          ) : (
            <motion.div 
                key="ai"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col"
            >
              <div className="flex-1 space-y-4 mb-4">
                {chatHistory.length === 0 && (
                    <div className="text-center py-8 text-slate-500 text-sm">
                        <Bot size={40} className="mx-auto mb-2 opacity-20" />
                        <p>Ask questions about {topic.label}.</p>
                    </div>
                )}
                {chatHistory.map((msg) => (
                  <div key={msg.id} className={clsx("flex", msg.role === 'user' ? "justify-end" : "justify-start")}>
                    <div className={clsx(
                        "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                        msg.role === 'user' 
                            ? "bg-blue-600 text-white rounded-br-sm" 
                            : "bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-sm"
                    )}>
                        {msg.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1">
                            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-100" />
                            <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-200" />
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <form onSubmit={handleSendMessage} className="relative">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask a question..."
                    className="w-full bg-slate-800 text-slate-200 rounded-xl pl-4 pr-12 py-3 border border-slate-700 focus:outline-none focus:border-blue-500 transition-all"
                />
                <button 
                    type="submit" 
                    disabled={!input.trim() || isLoading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 disabled:opacity-50"
                >
                    <Send size={16} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default Sidebar;