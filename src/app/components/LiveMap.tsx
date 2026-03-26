import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ChevronLeft, MapPin, Navigation, RefreshCw, Zap, Radio, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDistanceToNow } from 'date-fns';

export default function LiveMap() {
  const navigate = useNavigate();
  const { child, currentLocation, status, lastSynced, updateLocation } = useApp();

  const handleRefresh = () => {
    if (currentLocation) {
      updateLocation({
        ...currentLocation,
        lat: currentLocation.lat + (Math.random() - 0.5) * 0.001,
        lng: currentLocation.lng + (Math.random() - 0.5) * 0.001,
        timestamp: new Date().toISOString()
      });
    }
  };

  const statusConfig = {
    'On Time': { gradient: 'from-emerald-400 to-teal-400', color: 'emerald' },
    'Reminder': { gradient: 'from-amber-400 to-orange-400', color: 'amber' },
    'Late': { gradient: 'from-orange-400 to-red-400', color: 'red' },
    'Tracking': { gradient: 'from-red-500 to-pink-500', color: 'red' }
  };

  const currentConfig = statusConfig[status];

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-white/60 shadow-lg">
        <div className="p-3 sm:p-4 max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-4 flex-1">
              <motion.button
                whileHover={{ scale: 1.05, x: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-full shadow-lg"
              >
                <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-xs sm:text-sm font-semibold">Back</span>
              </motion.button>
              <div className="flex-1 min-w-0">
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent truncate">
                  📍 Live Location
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 truncate">Tracking {child?.name}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, rotate: 180 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              className="flex items-center gap-1 sm:gap-2 px-3 sm:px-5 py-2 sm:py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full shadow-xl"
            >
              <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-semibold hidden sm:inline">Refresh</span>
            </motion.button>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 max-w-6xl mx-auto">
        {/* Status Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 p-6 bg-gradient-to-r ${currentConfig.gradient} text-white rounded-3xl shadow-2xl relative overflow-hidden`}
        >
          <div className="absolute top-0 right-0 text-9xl opacity-10 -mr-8 -mt-8">📍</div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold opacity-90 mb-1">Current Status</p>
              <p className="text-3xl font-bold">{status}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold opacity-90 mb-1">Last Updated</p>
              <p className="text-lg font-bold">{formatDistanceToNow(new Date(lastSynced), { addSuffix: true })}</p>
            </div>
          </div>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/60 shadow-2xl mb-6 relative"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500"></div>
          
          <div className="relative w-full h-[500px] bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
            {/* Mock Map Background */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-10 grid-rows-10 h-full">
                {[...Array(100)].map((_, i) => (
                  <div key={i} className="border border-blue-300" />
                ))}
              </div>
            </div>

            {/* Animated Marker */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Pulse Rings */}
                <motion.div
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.5, 0, 0.5]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`absolute inset-0 -m-12 bg-${currentConfig.color}-400 rounded-full`}
                />
                <motion.div
                  animate={{
                    scale: [1, 1.8, 1],
                    opacity: [0.7, 0, 0.7]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                  className={`absolute inset-0 -m-8 bg-${currentConfig.color}-400 rounded-full`}
                />
                
                {/* Main Marker */}
                <motion.div
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="relative"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${currentConfig.gradient} rounded-full flex items-center justify-center shadow-2xl border-4 border-white relative z-10`}>
                    <Navigation className="w-10 h-10 text-white" />
                  </div>
                  {child && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-4 py-2 rounded-full shadow-xl text-sm font-bold border-2 border-gray-200"
                    >
                      <span className="text-xl mr-2">👧</span>
                      {child.name}
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </div>

            {/* Coordinates Display */}
            {currentLocation && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute top-4 left-4 bg-white/95 backdrop-blur-lg px-5 py-3 rounded-2xl shadow-xl border border-white/60"
              >
                <p className="text-xs text-gray-600 mb-1 font-semibold">GPS Coordinates</p>
                <p className="font-mono text-sm font-bold text-gray-800">
                  📍 {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                </p>
              </motion.div>
            )}

            {/* Live Indicator */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-4 right-4 bg-white/95 backdrop-blur-lg px-5 py-3 rounded-2xl shadow-xl border border-white/60"
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="w-3 h-3 bg-red-500 rounded-full"
                />
                <span className="text-sm font-bold text-gray-800">LIVE</span>
              </div>
            </motion.div>

            {/* Zoom Controls */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-14 h-14 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl flex items-center justify-center text-2xl font-bold border border-white/60 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 hover:text-white transition-all"
              >
                +
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-14 h-14 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl flex items-center justify-center text-2xl font-bold border border-white/60 hover:bg-gradient-to-br hover:from-blue-500 hover:to-cyan-500 hover:text-white transition-all"
              >
                −
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Location Info Cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative z-10">
              <div className="p-3 bg-blue-100 rounded-2xl w-fit mb-4">
                <MapPin className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Current Location</h3>
              <p className="text-2xl font-bold text-gray-800 mb-1">Near School</p>
              <p className="text-sm text-gray-500">San Francisco, CA</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative z-10">
              <div className="p-3 bg-purple-100 rounded-2xl w-fit mb-4">
                <TrendingUp className="w-8 h-8 text-purple-500" />
              </div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Movement Status</h3>
              <p className="text-2xl font-bold text-gray-800 mb-1">Walking</p>
              <p className="text-sm text-gray-500">~3 mph average</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-teal-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="relative z-10">
              <div className="p-3 bg-emerald-100 rounded-2xl w-fit mb-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <Radio className="w-8 h-8 text-emerald-500" />
                </motion.div>
              </div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Auto-Refresh</h3>
              <p className="text-2xl font-bold text-gray-800 mb-1">Active</p>
              <p className="text-sm text-gray-500">Updates every 5 seconds</p>
            </div>
          </motion.div>
        </div>

        {/* Action Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/alerts')}
          className="mt-6 w-full py-5 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white rounded-3xl shadow-2xl shadow-purple-500/50 font-bold text-lg flex items-center justify-center gap-3"
        >
          <Zap className="w-6 h-6" />
          View All Location Alerts
        </motion.button>
      </div>
    </div>
  );
}