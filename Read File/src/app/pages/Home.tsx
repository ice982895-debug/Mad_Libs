import { Link } from 'react-router';
import { Play, BarChart3, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#30364F] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="text-6xl md:text-7xl mb-4 text-[#F0F0DB]"
          >
            🎮 Mad Libs Adventure
          </motion.h1>
          <p className="text-xl text-[#ACBAC4]">
            Create hilarious stories by filling in the blanks!
          </p>
        </div>

        <div className="space-y-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/mode-select"
              className="block bg-[#F0F0DB] rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="bg-[#30364F] p-4 rounded-xl">
                  <Play className="w-8 h-8 text-[#F0F0DB]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl mb-1 text-[#30364F]">Play Game</h2>
                  <p className="text-[#30364F]/70">
                    Choose a mode and start creating funny stories
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/statistics"
              className="block bg-[#F0F0DB] rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="bg-[#ACBAC4] p-4 rounded-xl">
                  <BarChart3 className="w-8 h-8 text-[#30364F]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl mb-1 text-[#30364F]">Statistics</h2>
                  <p className="text-[#30364F]/70">
                    View your gaming progress and achievements
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/instructions"
              className="block bg-[#F0F0DB] rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="bg-[#E1D9BC] p-4 rounded-xl">
                  <BookOpen className="w-8 h-8 text-[#30364F]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl mb-1 text-[#30364F]">How to Play</h2>
                  <p className="text-[#30364F]/70">
                    Learn the rules and game modes
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="mt-8 text-center text-[#ACBAC4] text-sm">
          <p>25+ Stories • 6 Game Modes • Endless Fun! 🎉</p>
        </div>
      </motion.div>
    </div>
  );
}