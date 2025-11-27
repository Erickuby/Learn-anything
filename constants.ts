import { Topic } from './types';

export const CATEGORY_COLORS: Record<string, string> = {
  sciences: 'blue',
  mathematics: 'violet', // violet/purple
  humanities: 'amber',
  'social-sciences': 'rose',
  languages: 'cyan',
  technology: 'emerald',
  creative: 'pink',
  business: 'orange',
  lifestyle: 'teal',
  practical: 'lime',
  hobbies: 'indigo',
  professional: 'slate'
};

export const SEED_TOPICS: Topic[] = [
  // --- Sciences ---
  {
    id: 'sci-root',
    label: 'Sciences',
    description: 'Systematic study of the structure and behavior of the physical and natural world.',
    category: 'sciences',
    difficulty: 'beginner',
    resources: []
  },
  {
    id: 'physics',
    parentId: 'sci-root',
    label: 'Physics',
    description: 'Matter, energy, and the fundamental forces.',
    category: 'sciences',
    difficulty: 'intermediate',
    resources: []
  },
  {
    id: 'biology',
    parentId: 'sci-root',
    label: 'Biology',
    description: 'The study of life and living organisms.',
    category: 'sciences',
    difficulty: 'beginner',
    resources: []
  },

  // --- Technology ---
  {
    id: 'tech-root',
    label: 'Technology',
    description: 'Application of scientific knowledge for practical purposes.',
    category: 'technology',
    difficulty: 'beginner',
    resources: []
  },
  {
    id: 'programming',
    parentId: 'tech-root',
    label: 'Programming',
    description: 'Writing code to create software.',
    category: 'technology',
    difficulty: 'beginner',
    resources: []
  },
  {
    id: 'ai',
    parentId: 'tech-root',
    label: 'Artificial Intelligence',
    description: 'Simulation of human intelligence by machines.',
    category: 'technology',
    difficulty: 'advanced',
    resources: []
  },

  // --- Creative ---
  {
    id: 'creative-root',
    label: 'Creative Arts',
    description: 'Expression of human creative skill and imagination.',
    category: 'creative',
    difficulty: 'beginner',
    resources: []
  },
  {
    id: 'visual-arts',
    parentId: 'creative-root',
    label: 'Visual Arts',
    description: 'Drawing, painting, sculpture, and design.',
    category: 'creative',
    difficulty: 'beginner',
    resources: []
  },
  {
    id: 'music',
    parentId: 'creative-root',
    label: 'Music',
    description: 'Art of sound in time.',
    category: 'creative',
    difficulty: 'beginner',
    resources: []
  },

  // --- Business ---
  {
    id: 'business-root',
    label: 'Business',
    description: 'Organization involved in commercial, industrial, or professional activities.',
    category: 'business',
    difficulty: 'beginner',
    resources: []
  },
  {
    id: 'marketing',
    parentId: 'business-root',
    label: 'Marketing',
    description: 'Promoting and selling products or services.',
    category: 'business',
    difficulty: 'intermediate',
    resources: []
  },

  // Programming Children
  {
    id: 'web-dev',
    parentId: 'programming',
    label: 'Web Development',
    description: 'Building websites and web applications.',
    category: 'technology',
    difficulty: 'beginner',
    resources: []
  },
  {
    id: 'react',
    parentId: 'web-dev',
    label: 'React',
    description: 'Library for building user interfaces.',
    category: 'technology',
    difficulty: 'intermediate',
    resources: []
  }
];
