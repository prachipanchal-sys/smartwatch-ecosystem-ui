import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Heart, Footprints, Moon, Activity } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const stepsData = [
  { day: 'Mon', steps: 5234 },
  { day: 'Tue', steps: 6421 },
  { day: 'Wed', steps: 4892 },
  { day: 'Thu', steps: 7103 },
  { day: 'Fri', steps: 5234 },
  { day: 'Sat', steps: 8912 },
  { day: 'Sun', steps: 6543 },
];

const heartRateData = [
  { time: '6AM', bpm: 65 },
  { time: '9AM', bpm: 72 },
  { time: '12PM', bpm: 85 },
  { time: '3PM', bpm: 78 },
  { time: '6PM', bpm: 82 },
  { time: '9PM', bpm: 70 },
];

const sleepData = [
  { day: 'Mon', hours: 8.5 },
  { day: 'Tue', hours: 7.2 },
  { day: 'Wed', hours: 9.1 },
  { day: 'Thu', hours: 8.3 },
  { day: 'Fri', hours: 7.8 },
  { day: 'Sat', hours: 9.5 },
  { day: 'Sun', hours: 8.2 },
];

export default function ParentHealth() {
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
          <h1 className="text-3xl bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">Health Analytics</h1>
        </div>

        {/* Health Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Footprints, label: 'Avg Steps', value: '6,477', change: '+12%', color: 'from-teal-400 to-cyan-400' },
            { icon: Heart, label: 'Avg Heart Rate', value: '76 BPM', change: 'Normal', color: 'from-pink-400 to-red-400' },
            { icon: Moon, label: 'Avg Sleep', value: '8h 22m', change: '+5%', color: 'from-purple-400 to-indigo-400' },
            { icon: Activity, label: 'Active Minutes', value: '52 min', change: '+18%', color: 'from-orange-400 to-yellow-400' },
          ].map((stat, idx) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl mb-1">{stat.value}</div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{stat.label}</span>
                <span className="text-xs text-green-600">{stat.change}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Steps Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6">
          <h3 className="mb-4">Weekly Steps</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stepsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="steps" fill="url(#colorSteps)" radius={[10, 10, 0, 0]} />
              <defs>
                <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2DD4BF" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Heart Rate Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
            <h3 className="mb-4">Today's Heart Rate</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={heartRateData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="bpm" stroke="#F472B6" fill="url(#colorHeart)" />
                <defs>
                  <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F472B6" stopOpacity={0.8} />
                    <stop offset="100%" stopColor="#EF4444" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Sleep Chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
            <h3 className="mb-4">Weekly Sleep</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={sleepData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="hours" stroke="#A78BFA" strokeWidth={3} dot={{ fill: '#A78BFA', r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
