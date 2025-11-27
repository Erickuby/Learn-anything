import { create } from 'zustand';
import { Topic, ChatMessage, Course, Lesson, Module, Content } from './types';
import { SEED_TOPICS } from './constants';

export type AppView = 'home' | 'graph' | 'course-wizard' | 'course-view';

interface AppState {
  // Graph State
  topics: Topic[];
  selectedTopicId: string | null;
  
  // Navigation State
  currentView: AppView;
  searchQuery: string;
  
  // Chat State
  chatHistory: ChatMessage[];
  
  // Course State
  generatedCourses: Course[];
  activeCourseId: string | null;
  courseGenerationParams: { topic: string } | null; // Temp storage for transition

  // Actions
  setView: (view: AppView) => void;
  selectTopic: (topicId: string | null) => void;
  setSearchQuery: (query: string) => void;
  addChatMessage: (message: ChatMessage) => void;
  addTopicResource: (topicId: string, resource: any) => void;
  
  startCourseGeneration: (topic: string) => void;
  addCourse: (course: Course) => void;
  setActiveCourse: (courseId: string) => void;
  updateLessonContent: (courseId: string, moduleId: string, lessonId: string, content: Content) => void;
  markLessonComplete: (courseId: string, lessonId: string) => void;
}

export const useStore = create<AppState>((set) => ({
  topics: SEED_TOPICS,
  selectedTopicId: null,
  
  currentView: 'home',
  searchQuery: '',
  
  chatHistory: [],
  
  generatedCourses: [],
  activeCourseId: null,
  courseGenerationParams: null,

  setView: (view) => set({ currentView: view }),

  selectTopic: (topicId) => {
    set({ selectedTopicId: topicId, chatHistory: [] });
    if (topicId) set({ currentView: 'graph' });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  addChatMessage: (message) => set((state) => ({ 
    chatHistory: [...state.chatHistory, message] 
  })),

  addTopicResource: (topicId, resource) => set((state) => ({
    topics: state.topics.map(t => {
        if (t.id === topicId) {
            return { ...t, resources: [...t.resources, resource] };
        }
        return t;
    })
  })),

  startCourseGeneration: (topic) => set({ 
    courseGenerationParams: { topic },
    currentView: 'course-wizard'
  }),

  addCourse: (course) => set((state) => ({
    generatedCourses: [...state.generatedCourses, course],
    activeCourseId: course.id,
    currentView: 'course-view'
  })),

  setActiveCourse: (courseId) => set({ 
    activeCourseId: courseId,
    currentView: 'course-view'
  }),

  updateLessonContent: (courseId, moduleId, lessonId, content) => set((state) => ({
    generatedCourses: state.generatedCourses.map(c => {
      if (c.id !== courseId) return c;
      return {
        ...c,
        modules: c.modules.map(m => {
          if (m.id !== moduleId) return m;
          return {
            ...m,
            lessons: m.lessons.map(l => {
              if (l.id !== lessonId) return l;
              return { ...l, content };
            })
          };
        })
      };
    })
  })),

  markLessonComplete: (courseId, lessonId) => set((state) => ({
    generatedCourses: state.generatedCourses.map(c => {
      if (c.id !== courseId) return c;
      // Need deep update
      return {
        ...c,
        modules: c.modules.map(m => {
          const hasLesson = m.lessons.find(l => l.id === lessonId);
          if (!hasLesson) return m;
          return {
            ...m,
            lessons: m.lessons.map(l => 
              l.id === lessonId ? { ...l, isCompleted: true } : l
            )
          };
        })
      };
    })
  }))

}));