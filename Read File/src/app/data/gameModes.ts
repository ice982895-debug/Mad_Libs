export interface GameMode {
  id: string;
  name: string;
  icon: string;
  description: string;
  wordCount: number | 'all';
  showHints: boolean;
  difficulty: string;
}

export const gameModes: GameMode[] = [
  {
    id: 'lightning',
    name: 'Lightning',
    icon: '⚡',
    description: 'Perfect for a quick laugh. Fill just 3 words, the rest auto-fill!',
    wordCount: 3,
    showHints: true,
    difficulty: 'Beginner'
  },
  {
    id: 'fast',
    name: 'Fast',
    icon: '🚀',
    description: 'Speed run mode. Answer 8 words and watch the magic happen.',
    wordCount: 8,
    showHints: true,
    difficulty: 'Easy'
  },
  {
    id: 'balanced',
    name: 'Balanced',
    icon: '⚙️',
    description: 'The sweet spot. 10 words to fill, rest auto-fill.',
    wordCount: 10,
    showHints: true,
    difficulty: 'Medium'
  },
  {
    id: 'creative',
    name: 'Creative',
    icon: '🎨',
    description: 'Full creative control! Answer every word with helpful hints.',
    wordCount: 'all',
    showHints: true,
    difficulty: 'Hard'
  },
  {
    id: 'expert',
    name: 'Expert',
    icon: '🧠',
    description: 'The ultimate challenge! Fill every word without any guidance.',
    wordCount: 'all',
    showHints: false,
    difficulty: 'Extreme'
  },
  {
    id: 'custom',
    name: 'Custom',
    icon: '🎯',
    description: 'Design your own challenge - choose word count and hints!',
    wordCount: 'custom',
    showHints: true,
    difficulty: 'Custom'
  }
];
