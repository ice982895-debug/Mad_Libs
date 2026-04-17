import { Link, useParams, useNavigate } from 'react-router';
import { ArrowLeft, Shuffle } from 'lucide-react';
import { motion } from 'motion/react';
import { stories } from '../data/stories';

export default function StorySelection() {
  const { modeId } = useParams();
  const navigate = useNavigate();

  const handleStorySelect = (storyId: string) => {
    navigate(`/play/${modeId}/${storyId}`);
  };

  const handleRandomStory = () => {
    const randomStory = stories[Math.floor(Math.random() * stories.length)];
    navigate(`/play/${modeId}/${randomStory.id}`);
  };

  // Group stories by theme
  const themeGroups = stories.reduce((acc, story) => {
    if (!acc[story.theme]) {
      acc[story.theme] = [];
    }
    acc[story.theme].push(story);
    return acc;
  }, {} as Record<string, typeof stories>);

  return (
    <div className="min-h-screen bg-[#E1D9BC] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <Link
            to="/mode-select"
            className="inline-flex items-center gap-2 text-[#30364F] hover:text-[#30364F]/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Modes
          </Link>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRandomStory}
            className="flex items-center gap-2 bg-[#30364F] text-[#F0F0DB] px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
          >
            <Shuffle className="w-5 h-5" />
            Random Story
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl mb-4 text-[#30364F]">
            📖 Choose Your Story
          </h1>
          <p className="text-xl text-[#30364F]/80">
            Pick from {stories.length} unique adventures
          </p>
        </motion.div>

        <div className="space-y-8">
          {Object.entries(themeGroups).map(([theme, themeStories]) => (
            <div key={theme}>
              <h2 className="text-2xl text-[#30364F] mb-4">🎭 {theme}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {themeStories.map((story, index) => (
                  <motion.div
                    key={story.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <button
                      onClick={() => handleStorySelect(story.id)}
                      className="w-full bg-[#F0F0DB] rounded-xl p-6 shadow-lg hover:shadow-xl transition-all text-left"
                    >
                      <h3 className="text-xl mb-2 text-[#30364F]">{story.title}</h3>
                      <span className="inline-block bg-[#30364F] text-[#F0F0DB] px-3 py-1 rounded-full text-sm">
                        {story.theme}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}