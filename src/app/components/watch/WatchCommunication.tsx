import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Phone, MessageCircle, Video, Mic } from 'lucide-react';

const CONTACTS = [
  { name: 'Mom', emoji: '👩', color: 'from-pink-400 to-rose-400', status: 'online' },
  { name: 'Dad', emoji: '👨', color: 'from-blue-400 to-cyan-400', status: 'online' },
  { name: 'Grandma', emoji: '👵', color: 'from-purple-400 to-pink-400', status: 'offline' },
  { name: 'Grandpa', emoji: '👴', color: 'from-orange-400 to-yellow-400', status: 'online' },
];

const QUICK_MESSAGES = ['👋', '❤️', '😊', '🎉', '📍', '🏃', '🏠', '🚌'];

export default function WatchCommunication() {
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
          <h1 className="text-3xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Communication
          </h1>
        </div>

        {/* Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6"
        >
          <h3 className="mb-4">Favorite Contacts</h3>
          <div className="grid grid-cols-2 gap-4">
            {CONTACTS.map((contact, idx) => (
              <motion.div
                key={contact.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`bg-gradient-to-br ${contact.color} rounded-2xl p-6 shadow-lg cursor-pointer`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{contact.emoji}</div>
                  <div className="text-white">
                    <div>{contact.name}</div>
                    <div className="text-xs flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${contact.status === 'online' ? 'bg-green-300' : 'bg-gray-300'}`} />
                      {contact.status}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2 bg-white/30 backdrop-blur-lg rounded-xl flex items-center justify-center"
                  >
                    <Phone className="w-4 h-4 text-white" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2 bg-white/30 backdrop-blur-lg rounded-xl flex items-center justify-center"
                  >
                    <MessageCircle className="w-4 h-4 text-white" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 py-2 bg-white/30 backdrop-blur-lg rounded-xl flex items-center justify-center"
                  >
                    <Video className="w-4 h-4 text-white" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6"
        >
          <h3 className="mb-4">Quick Emoji Messages</h3>
          <div className="grid grid-cols-4 gap-3">
            {QUICK_MESSAGES.map((emoji, idx) => (
              <motion.button
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + idx * 0.03 }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
                className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center text-3xl shadow-lg hover:shadow-xl transition-shadow"
              >
                {emoji}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Voice Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <h3 className="mb-4">Voice Message</h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-6 bg-gradient-to-r from-orange-400 to-red-400 text-white rounded-2xl shadow-lg flex items-center justify-center gap-3"
          >
            <Mic className="w-6 h-6" />
            <span>Hold to Record Voice Message</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
