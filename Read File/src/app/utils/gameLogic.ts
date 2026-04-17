import { wordTypes } from '../data/stories';

export interface WordPlaceholder {
  type: string;
  index: number;
  value?: string;
}

// Extract all placeholders from a story template
export function extractPlaceholders(template: string): WordPlaceholder[] {
  const regex = /{([^}]+)}/g;
  const placeholders: WordPlaceholder[] = [];
  let match;
  let index = 0;

  while ((match = regex.exec(template)) !== null) {
    placeholders.push({
      type: match[1],
      index: index++
    });
  }

  return placeholders;
}

// Get hint for a word type
export function getHint(wordType: string): string {
  return wordTypes[wordType as keyof typeof wordTypes] || 'A word';
}

// Replace placeholders in template with user answers
export function fillTemplate(template: string, answers: Record<number, string>): string {
  const regex = /{([^}]+)}/g;
  let index = 0;
  
  return template.replace(regex, (match, type) => {
    const value = answers[index] || match;
    index++;
    return value;
  });
}

// Generate random word for auto-fill
export function generateRandomWord(type: string): string {
  const randomWords: Record<string, string[]> = {
    noun: ['banana', 'spaceship', 'unicorn', 'sandwich', 'rainbow', 'potato', 'jellyfish', 'volcano'],
    verb: ['dance', 'wiggle', 'explode', 'sneeze', 'bounce', 'sparkle', 'zoom', 'flutter'],
    adjective: ['sparkly', 'fluffy', 'gigantic', 'purple', 'mysterious', 'wiggly', 'magnificent', 'squishy'],
    adverb: ['quickly', 'silently', 'gracefully', 'awkwardly', 'mysteriously', 'wildly', 'slowly', 'dramatically'],
    plural_noun: ['pickles', 'robots', 'marshmallows', 'ninjas', 'cupcakes', 'bubbles', 'penguins', 'tacos'],
    place: ['Mars', 'the mall', 'Atlantis', 'Antarctica', 'Tokyo', 'Candyland', 'the moon', 'Hollywood'],
    name: ['Bob', 'Luna', 'Sparkles', 'Captain Awesome', 'Princess Peach', 'Dr. Zap', 'Thunder', 'Whiskers'],
    animal: ['penguin', 'dragon', 'platypus', 'flamingo', 'octopus', 'sloth', 'narwhal', 'peacock'],
    food: ['pizza', 'sushi', 'donuts', 'tacos', 'ice cream', 'chocolate', 'waffles', 'popcorn'],
    color: ['rainbow', 'neon green', 'hot pink', 'electric blue', 'golden', 'silver', 'invisible', 'glowing'],
    number: ['42', '99', '1000', '7', '13', '365', '100', '777'],
    exclamation: ['Wow!', 'Oh no!', 'Yikes!', 'Holy moly!', 'Zoinks!', 'Great Scott!', 'Eureka!', 'Bazinga!'],
    emotion: ['joy', 'excitement', 'surprise', 'confusion', 'wonder', 'amazement', 'glee', 'delight'],
    verb_ing: ['dancing', 'spinning', 'flying', 'glowing', 'exploding', 'singing', 'jumping', 'wiggling'],
    verb_past_tense: ['jumped', 'exploded', 'sparkled', 'zoomed', 'danced', 'bounced', 'wiggled', 'flew']
  };

  const words = randomWords[type] || randomWords.noun;
  return words[Math.floor(Math.random() * words.length)];
}

// Auto-fill remaining words
export function autoFillWords(
  placeholders: WordPlaceholder[], 
  currentAnswers: Record<number, string>
): Record<number, string> {
  const filledAnswers = { ...currentAnswers };
  
  placeholders.forEach((placeholder) => {
    if (!filledAnswers[placeholder.index]) {
      filledAnswers[placeholder.index] = generateRandomWord(placeholder.type);
    }
  });

  return filledAnswers;
}

// Format word type for display
export function formatWordType(type: string): string {
  return type
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// Statistics management
export interface GameStats {
  gamesPlayed: number;
  wordsEntered: number;
  favoriteMode: string;
  storiesCompleted: string[];
}

export function getStats(): GameStats {
  const stored = localStorage.getItem('madLibsStats');
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    gamesPlayed: 0,
    wordsEntered: 0,
    favoriteMode: '',
    storiesCompleted: []
  };
}

export function updateStats(
  wordsEntered: number, 
  modeId: string, 
  storyId: string
): void {
  const stats = getStats();
  stats.gamesPlayed += 1;
  stats.wordsEntered += wordsEntered;
  stats.favoriteMode = modeId;
  
  if (!stats.storiesCompleted.includes(storyId)) {
    stats.storiesCompleted.push(storyId);
  }

  localStorage.setItem('madLibsStats', JSON.stringify(stats));
}
