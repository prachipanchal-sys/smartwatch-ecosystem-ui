import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Gamepad2, Music, Trophy, Star, Zap } from 'lucide-react';

const GAMES = [
  { name: 'Memory Match', emoji: '🧠', color: 'from-blue-400 to-purple-400', plays: 12 },
  { name: 'Quick Math', emoji: '🔢', color: 'from-teal-400 to-cyan-400', plays: 8 },
  { name: 'Color Tap', emoji: '🎨', color: 'from-pink-400 to-rose-400', plays: 15 },
  { name: 'Word Search', emoji: '📝', color: 'from-orange-400 to-yellow-400', plays: 5 },
];

const ACHIEVEMENTS = [
  { name: '7-Day Streak', icon: '🔥', unlocked: true },
  { name: '10K Steps', icon: '👟', unlocked: true },
  { name: 'Early Bird', icon: '🌅', unlocked: true },
  { name: 'Perfect Sleep', icon: '😴', unlocked: false },
  { name: 'Hydration Hero', icon: '💧', unlocked: false },
  { name: 'Super Active', icon: '⚡', unlocked: true },
];

export default function WatchEntertainment() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/watch">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Back</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
            Entertainment
          </h1>
        </div>

        {/* Reward Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl p-8 shadow-xl mb-6 text-white text-center relative overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-4 right-4 text-6xl opacity-20"
          >
            ⭐
          </motion.div>
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="w-8 h-8" />
              <span className="text-5xl">850</span>
            </div>
            <div className="text-xl mb-2">Reward Points</div>
            <div className="text-sm opacity-80">Keep earning to unlock new themes!</div>
          </div>
        </motion.div>

        {/* Games */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Gamepad2 className="w-5 h-5" />
            <h3>Games</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {GAMES.map((game, idx) => (
              <motion.div
                key={game.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className={`bg-gradient-to-br ${game.color} rounded-2xl p-6 shadow-lg cursor-pointer text-white`}
              >
                <div className="text-4xl mb-3">{game.emoji}</div>
                <div className="mb-1">{game.name}</div>
                <div className="text-xs opacity-80">Played {game.plays} times</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Music Control */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Music className="w-5 h-5" />
            <h3>Music Player</h3>
          </div>
          <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl p-6 text-white">
            <div className="text-center mb-4">
              <div className="text-4xl mb-2">🎵</div>
              <div>Happy Kids Playlist</div>
              <div className="text-sm opacity-80">12 songs</div>
            </div>
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center"
              >
                ⏮️
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-full bg-white text-purple-400 flex items-center justify-center shadow-lg"
              >
                ▶️
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center"
              >
                ⏭️
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="w-5 h-5" />
            <h3>Achievement Badges</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {ACHIEVEMENTS.map((achievement, idx) => (
              <motion.div
                key={achievement.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + idx * 0.03 }}
                whileHover={{ scale: achievement.unlocked ? 1.1 : 1 }}
                className={`aspect-square rounded-2xl p-4 flex flex-col items-center justify-center text-center ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border-2 border-yellow-400'
                    : 'bg-gray-100 opacity-50'
                }`}
              >
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <div className="text-xs">{achievement.name}</div>
                {achievement.unlocked && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6 + idx * 0.03 }}
                    className="absolute top-1 right-1"
                  >
                    <Zap className="w-4 h-4 text-yellow-500" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
