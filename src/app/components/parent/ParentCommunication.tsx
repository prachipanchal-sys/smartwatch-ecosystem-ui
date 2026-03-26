import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Phone, Video, MessageCircle, Mic, Send } from 'lucide-react';

export default function ParentCommunication() {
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
          <h1 className="text-3xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Communication</h1>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {[
            { icon: Phone, label: 'Voice Call', color: 'from-blue-400 to-cyan-400' },
            { icon: Video, label: 'Video Call', color: 'from-purple-400 to-pink-400' },
            { icon: Mic, label: 'Voice Message', color: 'from-orange-400 to-red-400' },
          ].map((action, idx) => (
            <motion.div key={action.label} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }} whileHover={{ scale: 1.05, y: -5 }} whileTap={{ scale: 0.98 }}
              className={`bg-gradient-to-br ${action.color} rounded-3xl p-8 shadow-xl cursor-pointer text-white text-center`}>
              <action.icon className="w-12 h-12 mx-auto mb-3" />
              <div className="text-xl">{action.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick Messages */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6">
          <h3 className="mb-4">Quick Messages</h3>
          <div className="grid grid-cols-2 gap-3">
            {['Where are you?', 'Come home soon', 'Call me back', 'Love you! ❤️', 'Good job! 🎉', 'Stay safe'].map((msg, idx) => (
              <motion.button key={idx} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl text-left hover:shadow-lg transition-all">
                {msg}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Custom Message */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
          <h3 className="mb-4">Send Custom Message</h3>
          <div className="flex gap-3">
            <input type="text" placeholder="Type your message..." 
              className="flex-1 px-4 py-3 bg-white rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400" />
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-2xl shadow-lg flex items-center gap-2">
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
