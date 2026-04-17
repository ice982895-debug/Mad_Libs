import { Link } from 'react-router';
import { ArrowLeft, Trophy, BookOpen, Target, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { getStats } from '../utils/gameLogic';
import { gameModes } from '../data/gameModes';

export default function Statistics() {
  const stats = getStats();
  const favoriteMode = gameModes.find(m => m.id === stats.favoriteMode);

  return (
    <div className="min-h-screen bg-[#30364F] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#F0F0DB] hover:text-[#ACBAC4] transition-colors"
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
          <h1 className="text-5xl md:text-6xl mb-4 text-[#F0F0DB]">
            📊 Your Statistics
          </h1>
          <p className="text-xl text-[#ACBAC4]">
            Track your Mad Libs journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-[#30364F] p-4 rounded-xl">
                <Trophy className="w-8 h-8 text-[#F0F0DB]" />
              </div>
              <div>
                <div className="text-4xl text-[#30364F]">{stats.gamesPlayed}</div>
                <div className="text-[#30364F]/70">Games Played</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-[#ACBAC4] p-4 rounded-xl">
                <Target className="w-8 h-8 text-[#30364F]" />
              </div>
              <div>
                <div className="text-4xl text-[#30364F]">{stats.wordsEntered}</div>
                <div className="text-[#30364F]/70">Words Entered</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-[#E1D9BC] p-4 rounded-xl">
                <BookOpen className="w-8 h-8 text-[#30364F]" />
              </div>
              <div>
                <div className="text-4xl text-[#30364F]">{stats.storiesCompleted.length}</div>
                <div className="text-[#30364F]/70">Unique Stories</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-[#30364F] p-4 rounded-xl">
                <Star className="w-8 h-8 text-[#F0F0DB]" />
              </div>
              <div>
                <div className="text-2xl text-[#30364F]">{favoriteMode?.icon} {favoriteMode?.name || 'None'}</div>
                <div className="text-[#30364F]/70">Favorite Mode</div>
              </div>
            </div>
          </motion.div>
        </div>

        {stats.gamesPlayed === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 text-center shadow-xl"
          >
            <p className="text-xl text-[#30364F] mb-6">
              You haven't played any games yet! 🎮
            </p>
            <Link
              to="/mode-select"
              className="inline-block px-8 py-4 bg-[#30364F] text-[#F0F0DB] rounded-xl hover:shadow-lg transition-shadow"
            >
              Start Playing
            </Link>
          </motion.div>
        )}

        {stats.gamesPlayed > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <h2 className="text-2xl mb-4 text-[#30364F]">🎯 Achievements</h2>
            <div className="space-y-3">
              {stats.gamesPlayed >= 1 && (
                <div className="flex items-center gap-3 p-3 bg-[#E1D9BC] rounded-lg">
                  <span className="text-2xl">🎉</span>
                  <span className="text-[#30364F]">First Story Complete!</span>
                </div>
              )}
              {stats.gamesPlayed >= 5 && (
                <div className="flex items-center gap-3 p-3 bg-[#E1D9BC] rounded-lg">
                  <span className="text-2xl">🔥</span>
                  <span className="text-[#30364F]">Story Enthusiast - 5 Games</span>
                </div>
              )}
              {stats.gamesPlayed >= 10 && (
                <div className="flex items-center gap-3 p-3 bg-[#E1D9BC] rounded-lg">
                  <span className="text-2xl">🏆</span>
                  <span className="text-[#30364F]">Mad Libs Master - 10 Games</span>
                </div>
              )}
              {stats.wordsEntered >= 100 && (
                <div className="flex items-center gap-3 p-3 bg-[#E1D9BC] rounded-lg">
                  <span className="text-2xl">📝</span>
                  <span className="text-[#30364F]">Word Wizard - 100+ Words</span>
                </div>
              )}
              {stats.storiesCompleted.length >= 10 && (
                <div className="flex items-center gap-3 p-3 bg-[#E1D9BC] rounded-lg">
                  <span className="text-2xl">⭐</span>
                  <span className="text-[#30364F]">Story Explorer - 10 Different Stories</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}