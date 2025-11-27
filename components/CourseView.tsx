
import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { generateLessonContent, generateQuizContent } from '../services/gemini';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, CheckCircle, Circle, Play, ChevronDown, ChevronRight, Menu, HelpCircle } from 'lucide-react';
import clsx from 'clsx';
import { Lesson, LessonContent, Quiz } from '../types';
import QuizInterface from './QuizInterface';

const CourseView = () => {
  const { generatedCourses, activeCourseId, updateLessonContent, setView, markLessonComplete } = useStore();
  const course = generatedCourses.find(c => c.id === activeCourseId);

  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [isLoadingContent, setIsLoadingContent] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Set initial active lesson
  useEffect(() => {
    if (course && !activeLesson && course.modules.length > 0) {
      const firstMod = course.modules[0];
      setActiveModuleId(firstMod.id);
      if (firstMod.lessons.length > 0) {
        handleLessonSelect(firstMod.id, firstMod.lessons[0]);
      }
    }
  }, [course]);

  if (!course) return <div>Course not found</div>;

  const handleLessonSelect = async (moduleId: string, lesson: Lesson) => {
    setActiveModuleId(moduleId);
    setActiveLesson(lesson);
    
    // Check if content exists
    if (!lesson.content) {
      setIsLoadingContent(true);
      
      let content;
      if (lesson.type === 'quiz') {
        const module = course.modules.find(m => m.id === moduleId);
        content = await generateQuizContent(course.topic, module?.title || 'Module', course.difficulty);
      } else {
        content = await generateLessonContent(course.topic, lesson.title, course.difficulty);
      }

      if (content) {
        updateLessonContent(course.id, moduleId, lesson.id, content);
      }
      setIsLoadingContent(false);
    }
  };

  const handleComplete = () => {
      if (activeLesson) {
          markLessonComplete(course.id, activeLesson.id);
      }
  };

  // Helper to get fresh lesson data from store
  const currentLessonData = activeLesson 
    ? course.modules.find(m => m.id === activeModuleId)?.lessons.find(l => l.id === activeLesson.id) 
    : null;

  const content = currentLessonData?.content;

  // Render Lesson Content
  const renderContent = () => {
    if (isLoadingContent) {
        return (
            <div className="space-y-8 animate-pulse">
                <div className="h-8 bg-slate-800 rounded w-3/4" />
                <div className="h-4 bg-slate-800 rounded w-full" />
                <div className="h-4 bg-slate-800 rounded w-5/6" />
                <div className="h-64 bg-slate-800 rounded-xl" />
            </div>
        );
    }

    if (!content) {
        return (
            <div className="text-center py-20 text-slate-500">
                <p>Select a lesson to start learning.</p>
            </div>
        );
    }

    // Handle Quiz View
    if (activeLesson?.type === 'quiz' && 'questions' in content) {
        return (
            <QuizInterface 
                key={activeLesson.id}
                content={content as Quiz} 
                onComplete={handleComplete} 
            />
        );
    }

    // Handle Standard Text Lesson
    const textContent = content as LessonContent;
    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            {/* Header */}
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{activeLesson?.title}</h1>
                <div className="prose prose-invert prose-lg max-w-none text-slate-300">
                    <p className="lead text-xl text-slate-400 border-l-4 border-blue-500 pl-4 italic">
                        {textContent.introduction}
                    </p>
                </div>
            </div>

            {/* Sections */}
            <div className="space-y-12">
                {textContent.sections.map((section, idx) => (
                    <div key={idx} className="space-y-4">
                        <h2 className="text-2xl font-semibold text-blue-400">{section.heading}</h2>
                        <div className="prose prose-invert prose-slate max-w-none whitespace-pre-wrap leading-relaxed">
                            {section.body}
                        </div>
                    </div>
                ))}
            </div>

            {/* Key Takeaways */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4">
                    <CheckCircle className="text-green-500" size={20} />
                    Key Takeaways
                </h3>
                <ul className="space-y-2">
                    {textContent.keyTakeaways.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2" />
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
            
                {/* Practice Exercise */}
                {textContent.practiceExercise && (
                <div className="bg-blue-900/10 border border-blue-500/20 rounded-2xl p-6">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-blue-400 mb-2">
                        <BookOpen size={20} />
                        Try it yourself
                    </h3>
                    <p className="text-slate-300">{textContent.practiceExercise}</p>
                </div>
            )}

            {/* Complete Button */}
            <div className="pt-8 flex justify-center">
                <button
                    onClick={handleComplete}
                    disabled={currentLessonData?.isCompleted}
                    className={clsx(
                        "px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2",
                        currentLessonData?.isCompleted 
                            ? "bg-green-600 text-white cursor-default"
                            : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20"
                    )}
                >
                    {currentLessonData?.isCompleted ? (
                        <>
                            <CheckCircle size={20} />
                            Completed
                        </>
                    ) : "Mark as Complete"}
                </button>
            </div>
        </motion.div>
    );
  };

  return (
    <div className="flex h-screen w-screen bg-slate-950 overflow-hidden">
      
      {/* Sidebar - Course Outline */}
      <motion.div 
        animate={{ width: sidebarOpen ? 320 : 0, opacity: sidebarOpen ? 1 : 0 }}
        className="h-full border-r border-slate-800 bg-slate-900 flex flex-col overflow-hidden"
      >
        <div className="p-4 border-b border-slate-800 flex items-center gap-3 min-w-[320px]">
            <button onClick={() => setView('home')} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400">
                <ArrowLeft size={18} />
            </button>
            <h2 className="font-bold text-slate-100 truncate flex-1">{course.title}</h2>
        </div>
        
        <div className="flex-1 overflow-y-auto min-w-[320px]">
            {course.modules.map((module) => (
                <div key={module.id} className="border-b border-slate-800/50">
                    <div className="px-4 py-3 bg-slate-800/30 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        {module.title}
                    </div>
                    <div>
                        {module.lessons.map((lesson) => (
                            <button
                                key={lesson.id}
                                onClick={() => handleLessonSelect(module.id, lesson)}
                                className={clsx(
                                    "w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-slate-800 transition-colors border-l-2",
                                    activeLesson?.id === lesson.id 
                                        ? "bg-blue-500/10 border-blue-500" 
                                        : "border-transparent"
                                )}
                            >
                                <div className={clsx("mt-0.5", lesson.isCompleted ? "text-green-500" : "text-slate-600")}>
                                    {lesson.type === 'quiz' 
                                        ? (lesson.isCompleted ? <CheckCircle size={16} /> : <HelpCircle size={16} />)
                                        : (lesson.isCompleted ? <CheckCircle size={16} /> : <Circle size={16} />)
                                    }
                                </div>
                                <div>
                                    <div className={clsx("text-sm font-medium", activeLesson?.id === lesson.id ? "text-blue-400" : "text-slate-300")}>
                                        {lesson.title}
                                    </div>
                                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                                        <span>{lesson.duration}</span>
                                        {lesson.type === 'quiz' && <span className="bg-slate-700 px-1.5 rounded text-[10px]">Quiz</span>}
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Top Bar */}
        <div className="h-14 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 backdrop-blur-sm z-10">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-slate-400 hover:text-white">
                <Menu size={20} />
            </button>
            <div className="text-sm text-slate-500">
                {activeLesson?.duration} • {course.difficulty}
            </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-12 scroll-smooth">
            <div className="max-w-3xl mx-auto pb-20">
                {renderContent()}
            </div>
        </div>
      </div>
    </div>
  );
};

export default CourseView;
