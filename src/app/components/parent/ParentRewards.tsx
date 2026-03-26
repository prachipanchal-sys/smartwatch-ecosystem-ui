import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Star, Trophy, Gift, Zap } from 'lucide-react';

const REWARDS = [
  { name: 'Extra Playtime', cost: 100, icon: '🎮', unlocked: true },
  { name: 'New Watch Theme', cost: 150, icon: '🎨', unlocked: true },
  { name: 'Special Treat', cost: 200, icon: '🍦', unlocked: false },
  { name: 'Movie Night', cost: 300, icon: '🎬', unlocked: false },
  { name: 'Zoo Trip', cost: 500, icon: '🦁', unlocked: false },
  { name: 'New Game', cost: 400, icon: '🎮', unlocked: false },
];

export default function ParentRewards() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/parent">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg">
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Dashboard</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Rewards System</h1>
        </div>

        {/* Points Balance */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl p-8 shadow-xl mb-8 text-white text-center relative overflow-hidden">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-4 right-4 text-8xl opacity-20">⭐</motion.div>
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Star className="w-12 h-12" />
              <span className="text-6xl">850</span>
            </div>
            <div className="text-2xl mb-2">Emma's Reward Points</div>
            <div className="text-white/80">Keep earning by completing tasks and staying healthy!</div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Give Points', icon: Star, color: 'from-yellow-400 to-orange-400' },
            { label: 'Unlock Reward', icon: Gift, color: 'from-purple-400 to-pink-400' },
            { label: 'View History', icon: Trophy, color: 'from-teal-400 to-blue-400' },
          ].map((action, idx) => (
            <motion.div key={action.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }} whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.98 }}
              className={`bg-gradient-to-br ${action.color} rounded-3xl p-6 shadow-xl cursor-pointer text-white text-center`}>
              <action.icon className="w-10 h-10 mx-auto mb-3" />
              <div className="text-xl">{action.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Available Rewards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6">
          <h3 className="mb-6">Available Rewards</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {REWARDS.map((reward, idx) => (
              <motion.div key={reward.name} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.05 }} whileHover={{ scale: reward.unlocked ? 1 : 1.05, y: -5 }}
                className={`rounded-2xl p-6 text-center relative ${
                  reward.unlocked
                    ? 'bg-gray-100 opacity-60'
                    : 'bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200'
                }`}>
                <div className="text-5xl mb-3">{reward.icon}</div>
                <div className="mb-2">{reward.name}</div>
                <div className="flex items-center justify-center gap-2 text-yellow-600 mb-4">
                  <Star className="w-4 h-4" />
                  <span>{reward.cost} points</span>
                </div>
                {reward.unlocked ? (
                  <div className="text-sm text-green-600 flex items-center justify-center gap-1">
                    <Zap className="w-4 h-4" />
                    <span>Unlocked</span>
                  </div>
                ) : (
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="w-full py-2 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-xl text-sm">
                    Unlock
                  </motion.button>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Points History */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
          <h3 className="mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'Completed 10K steps goal', points: '+50', time: '2 hours ago', positive: true },
              { action: 'Unlocked: Extra Playtime', points: '-100', time: '1 day ago', positive: false },
              { action: 'Perfect sleep streak (7 days)', points: '+100', time: '2 days ago', positive: true },
              { action: 'Morning alarm completed', points: '+20', time: '2 days ago', positive: true },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div>
                  <div>{item.action}</div>
                  <div className="text-xs text-gray-500">{item.time}</div>
                </div>
                <span className={`text-lg ${item.positive ? 'text-green-600' : 'text-orange-600'}`}>
                  {item.points}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
