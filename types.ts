
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type Category = 
  | 'sciences' 
  | 'mathematics' 
  | 'humanities' 
  | 'social-sciences' 
  | 'languages' 
  | 'technology' 
  | 'creative' 
  | 'business' 
  | 'lifestyle' 
  | 'practical'
  | 'hobbies'
  | 'professional';

export interface Resource {
  id: string;
  title: string;
  url: string;
  description: string;
  type: 'article' | 'video' | 'course' | 'book' | 'tool';
  difficulty: Difficulty;
  upvotes: number;
}

export interface Topic {
  id: string;
  label: string;
  description: string;
  parentId?: string | null;
  category: Category;
  difficulty: Difficulty;
  resources: Resource[];
  x?: number;
  y?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

// --- Course Generation Types ---

export interface Course {
  id: string;
  topic: string;
  title: string;
  description: string;
  difficulty: string;
  estimatedDuration: string;
  modules: Module[];
  generatedAt: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  type: 'text' | 'exercise' | 'quiz';
  duration: string;
  content?: Content; // Union type
  isCompleted?: boolean;
}

export type Content = LessonContent | Quiz;

export interface LessonContent {
  introduction: string;
  sections: {
    heading: string;
    body: string; // Markdown-ish
  }[];
  keyTakeaways: string[];
  practiceExercise?: string;
}

export interface Quiz {
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface CourseGenerationParams {
  topic: string;
  level: string;
  goal: string;
  timeCommitment: string;
}
