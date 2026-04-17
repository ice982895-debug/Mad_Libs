import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, ArrowRight, Lightbulb, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { stories } from '../data/stories';
import { gameModes } from '../data/gameModes';
import { 
  extractPlaceholders, 
  getHint, 
  formatWordType,
  autoFillWords,
  updateStats 
} from '../utils/gameLogic';

export default function GamePlay() {
  const { modeId, storyId } = useParams();
  const navigate = useNavigate();
  
  const story = stories.find(s => s.id === storyId);
  const mode = gameModes.find(m => m.id === modeId);
  
  const [placeholders, setPlaceholders] = useState(extractPlaceholders(story?.template || ''));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentInput, setCurrentInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [maxWords, setMaxWords] = useState(0);

  useEffect(() => {
    if (!story) return;

    // Determine how many words to ask for
    let wordsToAsk = placeholders.length;
    
    if (mode?.id === 'custom') {
      const customConfig = localStorage.getItem('customModeConfig');
      if (customConfig) {
        const config = JSON.parse(customConfig);
        wordsToAsk = Math.min(config.wordCount, placeholders.length);
      }
    } else if (typeof mode?.wordCount === 'number') {
      wordsToAsk = Math.min(mode.wordCount, placeholders.length);
    }

    setMaxWords(wordsToAsk);
  }, [story, mode, placeholders.length]);

  if (!story || !mode) {
    return (
      <div className="min-h-screen bg-[#30364F] flex items-center justify-center">
        <div className="bg-[#F0F0DB] rounded-2xl p-8 text-center">
          <p className="text-2xl mb-4 text-[#30364F]">Story not found!</p>
          <Link to="/" className="text-[#ACBAC4] hover:underline">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const currentPlaceholder = placeholders[currentIndex];
  const progress = ((currentIndex + 1) / maxWords) * 100;
  const canShowHint = mode.showHints || (mode.id === 'custom' && JSON.parse(localStorage.getItem('customModeConfig') || '{}').showHints);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentInput.trim()) return;

    const newAnswers = {
      ...answers,
      [currentPlaceholder.index]: currentInput.trim()
    };
    setAnswers(newAnswers);
    setCurrentInput('');
    setShowHint(false);

    if (currentIndex + 1 < maxWords) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Game complete - auto-fill remaining and go to results
      const finalAnswers = autoFillWords(placeholders, newAnswers);
      updateStats(currentIndex + 1, mode.id, story.id);
      
      // Pass results to results page
      const results = {
        storyId: story.id,
        modeId: mode.id,
        answers: finalAnswers,
        template: story.template
      };
      localStorage.setItem('madLibsResults', JSON.stringify(results));
      navigate('/results');
    }
  };

  const handleSkip = () => {
    if (currentIndex + 1 < maxWords) {
      setCurrentIndex(currentIndex + 1);
      setCurrentInput('');
      setShowHint(false);
    } else {
      // Auto-fill and finish
      const finalAnswers = autoFillWords(placeholders, answers);
      updateStats(Object.keys(answers).length, mode.id, story.id);
      
      const results = {
        storyId: story.id,
        modeId: mode.id,
        answers: finalAnswers,
        template: story.template
      };
      localStorage.setItem('madLibsResults', JSON.stringify(results));
      navigate('/results');
    }
  };

  return (
    <div className="min-h-screen bg-[#30364F] p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <Link
            to={`/story-select/${modeId}`}
            className="inline-flex items-center gap-2 text-[#F0F0DB] hover:text-[#ACBAC4] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Stories
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#F0F0DB] rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#30364F] p-6 text-[#F0F0DB]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl mb-1">{story.title}</h1>
                <p className="text-[#ACBAC4]">{mode.icon} {mode.name} Mode</p>
              </div>
              <div className="text-right">
                <div className="text-2xl">
                  {currentIndex + 1} / {maxWords}
                </div>
                <div className="text-sm text-[#ACBAC4]">words</div>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="bg-[#ACBAC4] rounded-full h-2 overflow-hidden">
              <motion.div
                className="bg-[#E1D9BC] h-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Input Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-2xl mb-4 text-[#30364F]">
                  Enter a <span className="text-[#30364F]">{formatWordType(currentPlaceholder.type)}</span>:
                </label>
                
                <input
                  type="text"
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  placeholder={`Type your ${formatWordType(currentPlaceholder.type).toLowerCase()}...`}
                  className="w-full px-6 py-4 text-xl border-2 border-[#ACBAC4] rounded-xl focus:border-[#30364F] focus:outline-none transition-colors bg-white text-[#30364F]"
                  autoFocus
                />
              </div>

              {canShowHint && (
                <div className="mb-6">
                  <button
                    type="button"
                    onClick={() => setShowHint(!showHint)}
                    className="flex items-center gap-2 text-[#30364F] hover:text-[#30364F]/70 transition-colors"
                  >
                    <Lightbulb className="w-5 h-5" />
                    {showHint ? 'Hide hint' : 'Show hint'}
                  </button>
                  
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-2 p-4 bg-[#E1D9BC] border-2 border-[#ACBAC4] rounded-xl"
                    >
                      <p className="text-[#30364F]">
                        💡 {getHint(currentPlaceholder.type)}
                      </p>
                    </motion.div>
                  )}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="px-6 py-3 bg-[#ACBAC4] rounded-xl hover:bg-[#ACBAC4]/80 transition-colors text-[#30364F]"
                >
                  Skip
                </button>
                <button
                  type="submit"
                  disabled={!currentInput.trim()}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#30364F] text-[#F0F0DB] rounded-xl hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {currentIndex + 1 < maxWords ? (
                    <>
                      Next <ArrowRight className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      Finish <Check className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Show previously entered words */}
            {Object.keys(answers).length > 0 && (
              <div className="mt-8 pt-8 border-t border-[#ACBAC4]">
                <h3 className="text-sm text-[#30364F]/60 mb-3">Your words so far:</h3>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(answers).map(([index, word]) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-[#E1D9BC] text-[#30364F] rounded-full text-sm"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}