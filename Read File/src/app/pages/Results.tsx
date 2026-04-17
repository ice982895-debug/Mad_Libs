import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Home, RotateCcw, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { fillTemplate } from '../utils/gameLogic';
import { stories } from '../data/stories';
import confetti from 'canvas-confetti';

export default function Results() {
  const navigate = useNavigate();
  const [filledStory, setFilledStory] = useState('');
  const [storyTitle, setStoryTitle] = useState('');

  useEffect(() => {
    const resultsData = localStorage.getItem('madLibsResults');
    
    if (!resultsData) {
      navigate('/');
      return;
    }

    const { storyId, answers, template } = JSON.parse(resultsData);
    const story = stories.find(s => s.id === storyId);
    
    if (story) {
      setStoryTitle(story.title);
      setFilledStory(fillTemplate(template, answers));
    }

    // Celebrate!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, [navigate]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Mad Libs Story',
        text: filledStory
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(filledStory);
      alert('Story copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-[#ACBAC4] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#F0F0DB] rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#30364F] p-8 text-[#F0F0DB] text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="text-6xl mb-4"
            >
              🎉
            </motion.div>
            <h1 className="text-4xl md:text-5xl mb-2">Story Complete!</h1>
            <p className="text-xl text-[#ACBAC4]">{storyTitle}</p>
          </div>

          {/* Story Content */}
          <div className="p-8">
            <div className="bg-[#E1D9BC] rounded-xl p-8 mb-8">
              <p className="text-xl leading-relaxed text-[#30364F] whitespace-pre-wrap">
                {filledStory}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-[#30364F] text-[#F0F0DB] rounded-xl hover:shadow-lg transition-shadow"
                >
                  <Home className="w-5 h-5" />
                  Home
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/mode-select"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-[#30364F] text-[#F0F0DB] rounded-xl hover:shadow-lg transition-shadow"
                >
                  <RotateCcw className="w-5 h-5" />
                  Play Again
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <button
                  onClick={handleShare}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#30364F] text-[#F0F0DB] rounded-xl hover:shadow-lg transition-shadow"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center text-[#30364F]"
        >
          <p className="text-lg">
            🎮 Want another laugh? Try a different game mode!
          </p>
        </motion.div>
      </div>
    </div>
  );
}