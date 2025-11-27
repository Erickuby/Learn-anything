import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { generateCourseStructure } from '../services/gemini';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Clock, Target, ChevronRight, Loader2 } from 'lucide-react';

const steps = [
  { id: 'level', title: 'What is your current level?', icon: Brain },
  { id: 'goal', title: 'What is your goal?', icon: Target },
  { id: 'time', title: 'Daily time commitment?', icon: Clock },
];

const options = {
  level: [
    { value: 'Beginner', desc: 'New to this topic' },
    { value: 'Intermediate', desc: 'Some prior knowledge' },
    { value: 'Advanced', desc: 'Looking for mastery' }
  ],
  goal: [
    { value: 'General Understanding', desc: 'Just curious' },
    { value: 'Practical Application', desc: 'Want to build/do something' },
    { value: 'Professional', desc: 'For my career' }
  ],
  time: [
    { value: '15 min/day', desc: 'Casual learning' },
    { value: '30 min/day', desc: 'Steady pace' },
    { value: '1 hour/day', desc: 'Intensive' }
  ]
};

const CourseWizard = () => {
  const { courseGenerationParams, addCourse, setView } = useStore();
  const [stepIndex, setStepIndex] = useState(0);
  const [selections, setSelections] = useState({ level: '', goal: '', time: '' });
  const [isGenerating, setIsGenerating] = useState(false);
  
  // If no params, go back home
  if (!courseGenerationParams) {
    setView('home');
    return null;
  }

  const handleSelect = async (key: string, value: string) => {
    const newSelections = { ...selections, [key]: value };
    setSelections(newSelections);

    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      // Start Generation
      setIsGenerating(true);
      const course = await generateCourseStructure(
        courseGenerationParams.topic,
        newSelections.level,
        newSelections.goal,
        newSelections.time
      );
      
      if (course) {
        addCourse(course); // This sets view to 'course-view'
      } else {
        alert("Failed to generate course. Please try again.");
        setIsGenerating(false);
        setView('home');
      }
    }
  };

  const currentStep = steps[stepIndex];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex items-center justify-center p-6">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center]" style={{ backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

      <div className="max-w-xl w-full relative z-10">
        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center space-y-8"
            >
              <div className="relative">
                <div className="w-24 h-24 rounded-full border-4 border-slate-800 border-t-blue-500 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <Brain className="text-slate-600 animate-pulse" size={32} />
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Creating Your Course</h2>
                <p className="text-slate-400">
                  AI is structuring modules for <span className="text-blue-400 font-semibold">{courseGenerationParams.topic}</span>...
                </p>
              </div>
              <div className="w-full max-w-sm bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div className="h-full bg-blue-500 shimmer w-full origin-left" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl"
            >
              <button 
                onClick={() => setView('home')}
                className="text-slate-500 hover:text-white text-sm mb-6 flex items-center gap-1"
              >
                &larr; Cancel
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                    <currentStep.icon size={24} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">{currentStep.title}</h2>
                    <p className="text-sm text-slate-400">Step {stepIndex + 1} of 3</p>
                </div>
              </div>

              <div className="space-y-3">
                {options[currentStep.id as keyof typeof options].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelect(currentStep.id, opt.value)}
                    className="w-full text-left p-4 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 hover:border-blue-500/50 hover:ring-1 hover:ring-blue-500/50 transition-all group"
                  >
                    <div className="flex justify-between items-center">
                        <div>
                            <div className="font-semibold text-slate-200 group-hover:text-blue-400">{opt.value}</div>
                            <div className="text-sm text-slate-500">{opt.desc}</div>
                        </div>
                        <ChevronRight className="text-slate-600 group-hover:text-blue-400 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CourseWizard;
