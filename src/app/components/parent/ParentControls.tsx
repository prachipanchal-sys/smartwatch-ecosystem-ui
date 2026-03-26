import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Bell, Camera, Volume2, Lock, Power, Search } from 'lucide-react';
import { Switch } from '../ui/switch';

export default function ParentControls() {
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
          <h1 className="text-3xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Watch Controls</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: Bell, title: 'Ring Watch', desc: 'Make the watch ring to find it', color: 'from-blue-400 to-cyan-400' },
            { icon: Lock, title: 'School Mode', desc: 'Limit functions during school hours', color: 'from-purple-400 to-pink-400', toggle: true },
            { icon: Volume2, title: 'Silent Mode', desc: 'Mute all sounds and vibrations', color: 'from-teal-400 to-green-400', toggle: true },
            { icon: Camera, title: 'Remote Camera', desc: 'Take a photo from watch camera', color: 'from-orange-400 to-yellow-400' },
            { icon: Power, title: 'Power Off', desc: 'Remotely turn off the watch', color: 'from-red-400 to-pink-400' },
            { icon: Search, title: 'Find My Watch', desc: 'Show last known location', color: 'from-indigo-400 to-purple-400' },
          ].map((control, idx) => (
            <motion.div key={control.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${control.color} flex items-center justify-center`}>
                    <control.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3>{control.title}</h3>
                    <p className="text-sm text-gray-600">{control.desc}</p>
                  </div>
                </div>
                {control.toggle && <Switch />}
              </div>
              {!control.toggle && (
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className={`w-full py-3 bg-gradient-to-r ${control.color} text-white rounded-2xl shadow-lg`}>
                  Activate
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
