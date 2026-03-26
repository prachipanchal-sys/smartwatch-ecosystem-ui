import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, MapPin, Navigation, Shield, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function WatchLocation() {
  const [isInSafeZone, setIsInSafeZone] = useState(true);

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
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
          <h1 className="text-3xl bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Location
          </h1>
        </div>

        {/* Map Preview (Simulated) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6 overflow-hidden"
          style={{ height: '400px' }}
        >
          {/* Simulated Map Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-100 via-blue-100 to-purple-100 opacity-50" />
          
          {/* Grid Lines (map-like) */}
          <div className="absolute inset-0">
            <div className="w-full h-full" style={{
              backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }} />
          </div>

          {/* Safe Zone Circle */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border-4 border-teal-400/30 bg-teal-400/10"
          />

          {/* Current Location Marker */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-blue-400 flex items-center justify-center shadow-xl">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-teal-400"
              />
            </div>
          </motion.div>

          {/* Location Label */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-lg rounded-2xl px-4 py-2 shadow-lg">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-teal-400" />
              <div>
                <div className="text-xs text-gray-500">Current Location</div>
                <div className="text-sm">Central Park</div>
              </div>
            </div>
          </div>

          {/* GPS Accuracy */}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-lg rounded-2xl px-4 py-2 shadow-lg">
            <div className="text-xs text-gray-500">GPS Accuracy</div>
            <div className="text-sm text-teal-400">±5 meters</div>
          </div>
        </motion.div>

        {/* Status Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Safe Zone Status */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className={`bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl ${
              isInSafeZone ? 'border-teal-400' : 'border-orange-400'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${
                isInSafeZone ? 'from-teal-400 to-green-400' : 'from-orange-400 to-red-400'
              } flex items-center justify-center`}>
                {isInSafeZone ? (
                  <Shield className="w-6 h-6 text-white" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-white" />
                )}
              </div>
              <div>
                <div className="text-sm text-gray-500">Safe Zone Status</div>
                <div className={isInSafeZone ? 'text-teal-600' : 'text-orange-600'}>
                  {isInSafeZone ? 'Inside Safe Zone' : 'Outside Safe Zone'}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              {isInSafeZone 
                ? "You're within your safe zone. Parents are notified."
                : "You've left your safe zone. Parents have been alerted."}
            </p>
          </motion.div>

          {/* Location Sharing */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-500">Location Sharing</div>
                <div className="text-green-600">Active</div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Your location is being shared with Mom & Dad in real-time.
            </p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <h3 className="mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsInSafeZone(!isInSafeZone)}
              className="px-6 py-4 bg-gradient-to-r from-teal-400 to-blue-400 text-white rounded-2xl shadow-lg"
            >
              Refresh Location
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-4 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-2xl shadow-lg"
            >
              Send Location to Parents
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
