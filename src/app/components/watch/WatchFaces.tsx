import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Check } from 'lucide-react';
import { useState } from 'react';

const WATCH_FACES = [
  {
    id: 'digital-blue',
    name: 'Digital Blue',
    gradient: 'from-blue-400 via-blue-500 to-purple-500',
    type: 'Digital',
  },
  {
    id: 'analog-rainbow',
    name: 'Analog Rainbow',
    gradient: 'from-teal-400 via-cyan-500 to-blue-500',
    type: 'Analog',
  },
  {
    id: 'animated-sky',
    name: 'Animated Sky',
    gradient: 'from-orange-400 via-pink-500 to-purple-500',
    type: 'Animated',
  },
  {
    id: 'minimal-white',
    name: 'Minimal White',
    gradient: 'from-gray-100 to-gray-200',
    type: 'Digital',
  },
  {
    id: 'sport-red',
    name: 'Sport Red',
    gradient: 'from-red-400 via-pink-500 to-orange-500',
    type: 'Analog',
  },
  {
    id: 'nature-green',
    name: 'Nature Green',
    gradient: 'from-green-400 via-teal-500 to-emerald-500',
    type: 'Digital',
  },
  {
    id: 'space-dark',
    name: 'Space Dark',
    gradient: 'from-purple-900 via-indigo-900 to-blue-900',
    type: 'Animated',
  },
  {
    id: 'sunset-orange',
    name: 'Sunset Orange',
    gradient: 'from-yellow-400 via-orange-500 to-red-500',
    type: 'Analog',
  },
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    gradient: 'from-blue-300 via-cyan-400 to-teal-400',
    type: 'Digital',
  },
];

export default function WatchFaces() {
  const [selectedFace, setSelectedFace] = useState('digital-blue');
  const [time] = useState(new Date());

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/watch">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Back to Watch</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Watch Faces
          </h1>
          <div className="w-32" />
        </div>

        {/* Preview */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex justify-center mb-12"
        >
          <div className="relative w-64 h-64 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl p-3">
            <div
              className={`w-full h-full rounded-full bg-gradient-to-br ${
                WATCH_FACES.find((f) => f.id === selectedFace)?.gradient
              } flex items-center justify-center`}
            >
              <div className="text-center">
                <div className="text-4xl text-white mb-1">
                  {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                </div>
                <div className="text-xs text-white/80">
                  {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Face Selection Grid */}
        <div className="grid grid-cols-3 gap-6">
          {WATCH_FACES.map((face, idx) => (
            <motion.div
              key={face.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedFace(face.id)}
              className={`relative cursor-pointer rounded-3xl p-4 transition-all ${
                selectedFace === face.id
                  ? 'bg-white shadow-xl border-2 border-blue-400'
                  : 'bg-white/70 backdrop-blur-lg border border-white/30 shadow-lg'
              }`}
            >
              {/* Watch Preview */}
              <div className="relative w-full aspect-square mb-4">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 p-2">
                  <div className={`w-full h-full rounded-full bg-gradient-to-br ${face.gradient} flex items-center justify-center`}>
                    <div className="text-center">
                      <div className="text-xl text-white">14:30</div>
                      <div className="text-[8px] text-white/80">Mon, Mar 6</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Face Info */}
              <div className="text-center">
                <div className="mb-1">{face.name}</div>
                <div className="text-xs text-gray-500">{face.type}</div>
              </div>

              {/* Selected Check */}
              {selectedFace === face.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-8 h-8 rounded-full bg-blue-400 flex items-center justify-center shadow-lg"
                >
                  <Check className="w-5 h-5 text-white" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Apply Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <Link to="/watch">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-blue-400 to-purple-400 text-white rounded-full shadow-xl text-lg"
            >
              Apply Watch Face
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
