import { Link } from 'react-router';
import { motion } from 'motion/react';
import {
  Home,
  MapPin,
  Settings,
  Phone,
  Heart,
  Shield,
  Bell,
  Trophy,
  Battery,
  Signal,
  Wifi,
} from 'lucide-react';

export default function ParentDashboard() {
  const quickStats = [
    { label: 'Steps Today', value: '5,234', icon: '👟', color: 'from-teal-400 to-cyan-400' },
    { label: 'Heart Rate', value: '78 BPM', icon: '❤️', color: 'from-pink-400 to-red-400' },
    { label: 'Sleep Last Night', value: '8h 15m', icon: '😴', color: 'from-purple-400 to-indigo-400' },
    { label: 'Active Time', value: '45 min', icon: '⚡', color: 'from-orange-400 to-yellow-400' },
  ];

  const quickActions = [
    { name: 'Live Map', path: '/parent/map', icon: MapPin, color: 'from-teal-400 to-blue-400' },
    { name: 'Call Watch', path: '/parent/communication', icon: Phone, color: 'from-blue-400 to-purple-400' },
    { name: 'Health Stats', path: '/parent/health', icon: Heart, color: 'from-pink-400 to-red-400' },
    { name: 'Alerts', path: '/parent/alerts', icon: Bell, color: 'from-orange-400 to-yellow-400' },
    { name: 'Controls', path: '/parent/controls', icon: Settings, color: 'from-purple-400 to-pink-400' },
    { name: 'Rewards', path: '/parent/rewards', icon: Trophy, color: 'from-yellow-400 to-orange-400' },
  ];

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
            >
              <Home className="w-4 h-4" />
              <span className="text-sm">Home</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Parent Dashboard
          </h1>
          <Link to="/parent/settings">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
            >
              <Settings className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>

        {/* Child Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-400 to-purple-400 rounded-3xl p-8 shadow-xl mb-8 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 text-9xl opacity-10">👧</div>
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl mb-2">Emma's Watch</h2>
                <p className="text-white/80">Last updated: 2 minutes ago</p>
              </div>
              <div className="flex gap-2">
                <div className="px-3 py-1 bg-white/20 backdrop-blur-lg rounded-full flex items-center gap-1">
                  <Battery className="w-4 h-4" />
                  <span className="text-sm">87%</span>
                </div>
                <div className="px-3 py-1 bg-white/20 backdrop-blur-lg rounded-full flex items-center gap-1">
                  <Signal className="w-4 h-4" />
                  <Wifi className="w-4 h-4" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm">Current Location</span>
                </div>
                <div className="text-xl">Central Park</div>
                <div className="text-sm text-white/70">New York, NY</div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5" />
                  <span className="text-sm">Safe Zone Status</span>
                </div>
                <div className="text-xl text-green-300">Inside Safe Zone</div>
                <div className="text-sm text-white/70">No alerts</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.05 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-2xl mb-3`}>
                {stat.icon}
              </div>
              <div className="text-2xl mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-8"
        >
          <h3 className="mb-6">Quick Actions</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {quickActions.map((action, idx) => (
              <Link key={action.name} to={action.path}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className={`bg-gradient-to-br ${action.color} rounded-2xl p-6 shadow-lg cursor-pointer text-white`}
                >
                  <action.icon className="w-8 h-8 mb-3" />
                  <div>{action.name}</div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <h3 className="mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { time: '2 min ago', text: 'Emma entered safe zone: Central Park', icon: '🟢' },
              { time: '15 min ago', text: 'Step goal reached: 5,000 steps', icon: '🎯' },
              { time: '1 hour ago', text: 'Watch battery: 87%', icon: '🔋' },
              { time: '2 hours ago', text: 'Morning alarm completed', icon: '⏰' },
            ].map((activity, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + idx * 0.05 }}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl"
              >
                <div className="text-2xl">{activity.icon}</div>
                <div className="flex-1">
                  <div className="text-sm text-gray-600">{activity.time}</div>
                  <div>{activity.text}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
