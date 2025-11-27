import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import { AnimatePresence } from 'framer-motion';
import GraphView from './components/GraphView';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Home from './components/Home';
import CourseWizard from './components/CourseWizard';
import CourseView from './components/CourseView';
import { useStore } from './store';

const App = () => {
  const { selectedTopicId, currentView } = useStore();

  return (
    <div className="w-screen h-screen bg-slate-950 text-slate-200 overflow-hidden relative font-sans">
      
      {currentView === 'course-view' ? (
        <CourseView />
      ) : (
        <>
          <Header />
          
          <main className="w-full h-full relative">
            {currentView === 'home' && <Home />}
            
            {currentView === 'graph' && (
              <div className="w-full h-full pt-16">
                 <ReactFlowProvider>
                    <GraphView />
                 </ReactFlowProvider>
                 <AnimatePresence>
                    {selectedTopicId && <Sidebar />}
                 </AnimatePresence>
              </div>
            )}
            
            {currentView === 'course-wizard' && <CourseWizard />}
          </main>
        </>
      )}

      {/* Global Gradient Overlay for Aesthetics (only on home/graph) */}
      {(currentView === 'home' || currentView === 'graph') && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent z-0" />
      )}
    </div>
  );
};

export default App;
