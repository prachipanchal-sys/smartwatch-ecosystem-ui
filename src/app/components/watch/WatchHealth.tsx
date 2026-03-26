import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Heart, Activity, Moon, Footprints, Droplets } from 'lucide-react';

export default function WatchHealth() {
  const healthStats = [
    { icon: Footprints, label: 'Steps', value: '5,234', goal: '8,000', progress: 65, color: 'from-teal-400 to-cyan-400' },
    { icon: Heart, label: 'Heart Rate', value: '78', unit: 'BPM', progress: 78, color: 'from-pink-400 to-red-400' },
    { icon: Moon, label: 'Sleep', value: '8h 15m', goal: '9h', progress: 90, color: 'from-purple-400 to-indigo-400' },
    { icon: Activity, label: 'Active Minutes', value: '45', goal: '60', progress: 75, color: 'from-orange-400 to-yellow-400' },
    { icon: Droplets, label: 'Water', value: '4', goal: '8', progress: 50, color: 'from-blue-400 to-cyan-400' },
  ];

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
          <h1 className="text-3xl bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
            Health
          </h1>
        </div>

        {/* Activity Rings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-xl mb-6"
        >
          <h3 className="mb-6">Today's Activity</h3>
          <div className="flex justify-center mb-6">
            <div className="relative w-48 h-48">
              {/* Activity Rings */}
              <svg className="w-full h-full transform -rotate-90">
                {/* Steps Ring */}
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <motion.circle
                  initial={{ strokeDashoffset: 502 }}
                  animate={{ strokeDashoffset: 502 - (502 * 65) / 100 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  cx="96"
                  cy="96"
                  r="80"
                  fill="none"
                  stroke="url(#gradient-teal)"
                  strokeWidth="12"
                  strokeDasharray="502"
                  strokeLinecap="round"
                />

                {/* Heart Ring */}
                <circle
                  cx="96"
                  cy="96"
                  r="60"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <motion.circle
                  initial={{ strokeDashoffset: 377 }}
                  animate={{ strokeDashoffset: 377 - (377 * 78) / 100 }}
                  transition={{ duration: 1, delay: 0.4 }}
                  cx="96"
                  cy="96"
                  r="60"
                  fill="none"
                  stroke="url(#gradient-pink)"
                  strokeWidth="12"
                  strokeDasharray="377"
                  strokeLinecap="round"
                />

                {/* Activity Ring */}
                <circle
                  cx="96"
                  cy="96"
                  r="40"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <motion.circle
                  initial={{ strokeDashoffset: 251 }}
                  animate={{ strokeDashoffset: 251 - (251 * 90) / 100 }}
                  transition={{ duration: 1, delay: 0.6 }}
                  cx="96"
                  cy="96"
                  r="40"
                  fill="none"
                  stroke="url(#gradient-orange)"
                  strokeWidth="12"
                  strokeDasharray="251"
                  strokeLinecap="round"
                />

                <defs>
                  <linearGradient id="gradient-teal" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2DD4BF" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                  <linearGradient id="gradient-pink" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#EF4444" />
                  </linearGradient>
                  <linearGradient id="gradient-orange" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FB923C" />
                    <stop offset="100%" stopColor="#FBBF24" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl">🎯</div>
                  <div className="text-sm text-gray-600 mt-1">Great Day!</div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-6 text-center">
            <div>
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 mx-auto mb-1" />
              <div className="text-xs text-gray-600">Steps</div>
            </div>
            <div>
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-400 to-red-400 mx-auto mb-1" />
              <div className="text-xs text-gray-600">Heart</div>
            </div>
            <div>
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 mx-auto mb-1" />
              <div className="text-xs text-gray-600">Active</div>
            </div>
          </div>
        </motion.div>

        {/* Health Stats Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {healthStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-500">{stat.label}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl">{stat.value}</span>
                    {stat.unit && <span className="text-sm text-gray-500">{stat.unit}</span>}
                    {stat.goal && <span className="text-sm text-gray-400">/ {stat.goal}</span>}
                  </div>
                </div>
              </div>
              {/* Progress Bar */}
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${stat.progress}%` }}
                  transition={{ duration: 1, delay: 0.2 + idx * 0.1 }}
                  className={`h-full bg-gradient-to-r ${stat.color}`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
