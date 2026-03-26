import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Clock, Timer, TimerReset, Calendar, Cloud, Flashlight } from 'lucide-react';
import { useState } from 'react';

export default function WatchUtilities() {
  const [time] = useState(new Date());

  const utilities = [
    { icon: Clock, label: 'Alarm', color: 'from-blue-400 to-cyan-400', description: '2 alarms set' },
    { icon: Timer, label: 'Timer', color: 'from-purple-400 to-pink-400', description: 'Set countdown' },
    { icon: TimerReset, label: 'Stopwatch', color: 'from-teal-400 to-green-400', description: 'Track time' },
    { icon: Calendar, label: 'Calendar', color: 'from-orange-400 to-yellow-400', description: '3 events today' },
    { icon: Cloud, label: 'Weather', color: 'from-cyan-400 to-blue-400', description: '72°F Sunny' },
    { icon: Flashlight, label: 'Flashlight', color: 'from-yellow-400 to-orange-400', description: 'Toggle light' },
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
          <h1 className="text-3xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Utilities
          </h1>
        </div>

        {/* Current Time Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl p-8 shadow-xl mb-6 text-white text-center"
        >
          <div className="text-6xl mb-2">
            {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
          </div>
          <div className="text-xl">
            {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </div>
        </motion.div>

        {/* Utilities Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {utilities.map((utility, idx) => (
            <motion.div
              key={utility.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${utility.color} flex items-center justify-center mb-4`}>
                <utility.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2">{utility.label}</h3>
              <p className="text-sm text-gray-600">{utility.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <h3 className="mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-4 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-2xl shadow-lg"
            >
              Set Alarm
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-4 bg-gradient-to-r from-teal-400 to-green-400 text-white rounded-2xl shadow-lg"
            >
              Start Timer
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}