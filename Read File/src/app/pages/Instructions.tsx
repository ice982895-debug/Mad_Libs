import { Link } from "react-router";
import {
  ArrowLeft,
  Zap,
  Rocket,
  Settings,
  Palette,
  Brain,
  Target,
} from "lucide-react";
import { motion } from "motion/react";

export default function Instructions() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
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
            📖 How to Play
          </h1>
          <p className="text-xl text-[#30364F]/80">
            Learn the rules and master every mode
          </p>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <h2 className="text-3xl mb-4 text-[#30364F]">
              🎮 What is Mad Libs?
            </h2>
            <p className="text-lg text-[#30364F]/80 mb-4">
              Mad Libs is a hilarious word game where you fill
              in blanks to create funny stories! You'll be asked
              to provide different types of words (nouns, verbs,
              adjectives, etc.) without knowing the story
              context. The result? Unexpected and laugh-out-loud
              tales!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <h2 className="text-3xl mb-6 text-[#30364F]">
              🎯 How to Play
            </h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="bg-[#30364F] text-[#F0F0DB] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    Choose a Game Mode
                  </h3>
                  <p className="text-[#30364F]/70">
                    Pick from 6 different difficulty levels
                    based on your mood
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-[#30364F] text-[#F0F0DB] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    Select a Story
                  </h3>
                  <p className="text-[#30364F]/70">
                    Browse 25+ unique stories or pick a random
                    one for surprise
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-[#30364F] text-[#F0F0DB] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    Fill in the Blanks
                  </h3>
                  <p className="text-[#30364F]/70">
                    Enter words when prompted - be as silly as
                    you want!
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-[#30364F] text-[#F0F0DB] rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    Enjoy Your Story
                  </h3>
                  <p className="text-[#30364F]/70">
                    Read the hilarious result and share with
                    friends!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <h2 className="text-3xl mb-6 text-[#30364F]">
              🎨 Game Modes
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-[#E1D9BC] rounded-xl">
                <Zap className="w-6 h-6 text-[#30364F] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    ⚡ Lightning Mode
                  </h3>
                  <p className="text-[#30364F]/70">
                    <strong>3 words only</strong> - Perfect for
                    quick laughs and beginners
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#E1D9BC] rounded-xl">
                <Rocket className="w-6 h-6 text-[#30364F] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    🚀 Fast Mode
                  </h3>
                  <p className="text-[#30364F]/70">
                    <strong>8 words</strong> - Speed through
                    stories with just enough input
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#E1D9BC] rounded-xl">
                <Settings className="w-6 h-6 text-[#30364F] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    ⚙️ Balanced Mode
                  </h3>
                  <p className="text-[#30364F]/70">
                    <strong>10 words</strong> - The sweet spot
                    for most players
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#E1D9BC] rounded-xl">
                <Palette className="w-6 h-6 text-[#30364F] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    🎨 Creative Mode
                  </h3>
                  <p className="text-[#30364F]/70">
                    <strong>All words with hints</strong> - Full
                    control over every word
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#E1D9BC] rounded-xl">
                <Brain className="w-6 h-6 text-[#30364F] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    🧠 Expert Mode
                  </h3>
                  <p className="text-[#30364F]/70">
                    <strong>All words, NO hints</strong> - The
                    ultimate challenge!
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-[#E1D9BC] rounded-xl">
                <Target className="w-6 h-6 text-[#30364F] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl mb-1 text-[#30364F]">
                    🎯 Custom Mode
                  </h3>
                  <p className="text-[#30364F]/70">
                    <strong>Your rules</strong> - Choose word
                    count and toggle hints
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#F0F0DB] rounded-2xl p-8 shadow-xl"
          >
            <h2 className="text-3xl mb-4 text-[#30364F]">
              💡 Pro Tips
            </h2>
            <div className="space-y-3">
              <div className="flex gap-3">
                <span className="text-2xl">🎯</span>
                <p className="text-[#30364F] flex-1">
                  The sillier your words, the funnier the story!
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">💡</span>
                <p className="text-[#30364F] flex-1">
                  Use the hint button if you're not sure what
                  word type to use
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">⏭️</span>
                <p className="text-[#30364F] flex-1">
                  Skip words to auto-fill them with random funny
                  words
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">🎲</span>
                <p className="text-[#30364F] flex-1">
                  Try the random story button for unexpected
                  adventures
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">📊</span>
                <p className="text-[#30364F] flex-1">
                  Check your statistics to track your progress
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center"
          >
            <Link
              to="/mode-select"
              className="inline-block px-8 py-4 bg-[#30364F] text-[#F0F0DB] rounded-xl shadow-xl hover:shadow-2xl transition-shadow text-xl"
            >
              Ready to Play! 🎮
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}