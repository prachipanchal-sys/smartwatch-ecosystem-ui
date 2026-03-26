import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, AlertCircle, MapPin, Battery, Shield, Clock } from 'lucide-react';

const ALERTS = [
  { id: 1, type: 'warning', icon: MapPin, title: 'Left Safe Zone', desc: 'Emma left school safe zone', time: '10 min ago', color: 'orange' },
  { id: 2, type: 'info', icon: Battery, title: 'Low Battery', desc: 'Watch battery at 15%', time: '1 hour ago', color: 'blue' },
  { id: 3, type: 'success', icon: Shield, title: 'Entered Safe Zone', desc: 'Emma arrived at home', time: '2 hours ago', color: 'green' },
  { id: 4, type: 'warning', icon: Clock, title: 'School Mode Ended', desc: 'School hours finished', time: '3 hours ago', color: 'purple' },
];

export default function ParentAlerts() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/parent">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg">
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Dashboard</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Safety Alerts</h1>
        </div>

        {/* Alert Summary */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Today', value: '12', color: 'from-blue-400 to-cyan-400' },
            { label: 'Warnings', value: '3', color: 'from-orange-400 to-yellow-400' },
            { label: 'Critical', value: '0', color: 'from-red-400 to-pink-400' },
            { label: 'Resolved', value: '9', color: 'from-green-400 to-teal-400' },
          ].map((stat, idx) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`bg-gradient-to-br ${stat.color} rounded-3xl p-6 shadow-xl text-white`}>
              <div className="text-4xl mb-2">{stat.value}</div>
              <div className="text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Alerts List */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
          <h3 className="mb-6">Recent Alerts</h3>
          <div className="space-y-4">
            {ALERTS.map((alert, idx) => (
              <motion.div key={alert.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                className={`p-6 rounded-2xl border-l-4 border-${alert.color}-400 bg-${alert.color}-50`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-${alert.color}-400 flex items-center justify-center flex-shrink-0`}>
                    <alert.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4>{alert.title}</h4>
                        <p className="text-sm text-gray-600">{alert.desc}</p>
                      </div>
                      <span className="text-xs text-gray-500">{alert.time}</span>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        className={`px-4 py-2 bg-${alert.color}-400 text-white rounded-xl text-sm`}>
                        View Details
                      </motion.button>
                      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-white rounded-xl text-sm border border-gray-200">
                        Dismiss
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
