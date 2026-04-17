import { Link, useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { gameModes } from '../data/gameModes';
import { useState } from 'react';

export default function ModeSelection() {
  const navigate = useNavigate();
  const [showCustomDialog, setShowCustomDialog] = useState(false);
  const [customWordCount, setCustomWordCount] = useState(10);
  const [customHints, setCustomHints] = useState(true);

  const handleModeSelect = (modeId: string) => {
    if (modeId === 'custom') {
      setShowCustomDialog(true);
    } else {
      navigate(`/story-select/${modeId}`);
    }
  };

  const handleCustomSubmit = () => {
    const customConfig = {
      wordCount: customWordCount,
      showHints: customHints
    };
    localStorage.setItem('customModeConfig', JSON.stringify(customConfig));
    navigate('/story-select/custom');
  };

  return (
    <div className="min-h-screen bg-[#ACBAC4] p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#30364F] hover:text-[#30364F]/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl mb-4 text-[#30364F]">
            Choose Your Game Mode
          </h1>
          <p className="text-xl text-[#30364F]/80">
            Pick a difficulty level that suits your style
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gameModes.map((mode, index) => (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <button
                onClick={() => handleModeSelect(mode.id)}
                className="w-full bg-[#F0F0DB] rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all text-left"
              >
                <div className="text-5xl mb-4">{mode.icon}</div>
                <h3 className="text-2xl mb-2 text-[#30364F]">{mode.name}</h3>
                <div className="inline-block bg-[#30364F] text-[#F0F0DB] px-3 py-1 rounded-full text-sm mb-3">
                  {mode.difficulty}
                </div>
                <p className="text-[#30364F]/70 mb-4">{mode.description}</p>
                <div className="flex gap-2 text-sm">
                  <span className="bg-[#E1D9BC] text-[#30364F] px-3 py-1 rounded-full">
                    {mode.wordCount === 'all' 
                      ? 'All words' 
                      : mode.wordCount === 'custom'
                      ? 'Custom'
                      : `${mode.wordCount} words`}
                  </span>
                  <span className="bg-[#ACBAC4] text-[#30364F] px-3 py-1 rounded-full">
                    {mode.showHints ? 'Hints on' : 'No hints'}
                  </span>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Custom Mode Dialog */}
      {showCustomDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 max-w-md w-full"
          >
            <h2 className="text-3xl mb-6 text-[#30364F]">🎯 Customize Your Game</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-2 text-[#30364F]">
                  Number of words to fill: {customWordCount}
                </label>
                <input
                  type="range"
                  min="3"
                  max="20"
                  value={customWordCount}
                  onChange={(e) => setCustomWordCount(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-[#30364F]/60 mt-1">
                  <span>3</span>
                  <span>20</span>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer text-[#30364F]">
                  <input
                    type="checkbox"
                    checked={customHints}
                    onChange={(e) => setCustomHints(e.target.checked)}
                    className="w-5 h-5 rounded"
                  />
                  <span>Show hints for word types</span>
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCustomDialog(false)}
                  className="flex-1 px-6 py-3 bg-[#ACBAC4] rounded-xl hover:bg-[#ACBAC4]/80 transition-colors text-[#30364F]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCustomSubmit}
                  className="flex-1 px-6 py-3 bg-[#30364F] text-[#F0F0DB] rounded-xl hover:shadow-lg transition-shadow"
                >
                  Start Game
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}