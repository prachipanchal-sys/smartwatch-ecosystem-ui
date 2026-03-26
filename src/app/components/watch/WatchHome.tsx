import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Phone,
  Heart,
  Shield,
  Clock,
  Gamepad2,
  Battery,
  Wifi,
  Signal,
  Bluetooth,
  ChevronLeft,
  Home,
} from 'lucide-react';

const WATCH_FACES = [
  {
    id: 'digital',
    name: 'Digital Blue',
    gradient: 'from-blue-400 to-purple-500',
  },
  {
    id: 'analog',
    name: 'Analog Rainbow',
    gradient: 'from-teal-400 to-blue-500',
  },
  {
    id: 'animated',
    name: 'Animated Sky',
    gradient: 'from-orange-400 to-pink-500',
  },
];

export default function WatchHome() {
  const [currentFace, setCurrentFace] = useState(0);
  const [time, setTime] = useState(new Date());

  // Update time every second
  useState(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  });

  const watchFace = WATCH_FACES[currentFace];

  const apps = [
    { name: 'Location', icon: MapPin, path: '/watch/location', color: 'from-teal-400 to-blue-400' },
    { name: 'Call', icon: Phone, path: '/watch/communication', color: 'from-blue-400 to-purple-400' },
    { name: 'Health', icon: Heart, path: '/watch/health', color: 'from-pink-400 to-red-400' },
    { name: 'Safety', icon: Shield, path: '/watch/safety', color: 'from-orange-400 to-yellow-400' },
    { name: 'Tools', icon: Clock, path: '/watch/utilities', color: 'from-purple-400 to-pink-400' },
    { name: 'Games', icon: Gamepad2, path: '/watch/entertainment', color: 'from-green-400 to-teal-400' },
  ];

  const swipeNext = () => {
    setCurrentFace((prev) => (prev + 1) % WATCH_FACES.length);
  };

  const swipePrev = () => {
    setCurrentFace((prev) => (prev - 1 + WATCH_FACES.length) % WATCH_FACES.length);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 relative">
      <Link to="/" className="absolute top-8 left-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
        >
          <Home className="w-4 h-4" />
          <span className="text-sm">Home</span>
        </motion.button>
      </Link>

      <div className="flex flex-col items-center gap-8">
        {/* Watch Device */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Watch Body */}
          <div className="relative w-[400px] h-[400px]">
            {/* Watch Circle Container */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 shadow-2xl p-4">
              {/* Watch Screen */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={watchFace.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className={`w-full h-full rounded-full bg-gradient-to-br ${watchFace.gradient} p-6 flex flex-col items-center justify-center relative overflow-hidden`}
                >
                  {/* Status Icons */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <div className="flex gap-1">
                      <Signal className="w-3 h-3 text-white/80" />
                      <Wifi className="w-3 h-3 text-white/80" />
                      <Bluetooth className="w-3 h-3 text-white/80" />
                    </div>
                    <div className="flex items-center gap-1">
                      <Battery className="w-3 h-3 text-white/80" />
                      <span className="text-[10px] text-white/80">87%</span>
                    </div>
                  </div>

                  {/* Time Display */}
                  <motion.div
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-center mb-6"
                  >
                    <div className="text-6xl text-white mb-1">
                      {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </div>
                    <div className="text-sm text-white/80">
                      {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </div>
                  </motion.div>

                  {/* Quick Stats */}
                  <div className="flex gap-4 text-white/90">
                    <div className="text-center">
                      <div className="text-xl">5,234</div>
                      <div className="text-[10px]">Steps</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl">78</div>
                      <div className="text-[10px]">BPM</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl">8h</div>
                      <div className="text-[10px]">Sleep</div>
                    </div>
                  </div>

                  {/* Swipe Indicators */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                    {WATCH_FACES.map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${
                          idx === currentFace ? 'bg-white w-4' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Swipe Buttons */}
            <button
              onClick={swipePrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 w-12 h-12 rounded-full bg-white/70 backdrop-blur-lg border border-white/30 shadow-lg flex items-center justify-center hover:bg-white transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={swipeNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 w-12 h-12 rounded-full bg-white/70 backdrop-blur-lg border border-white/30 shadow-lg flex items-center justify-center hover:bg-white transition-all rotate-180"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* App Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-3 gap-4"
        >
          {apps.map((app, idx) => (
            <Link key={app.name} to={app.path}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${app.color} shadow-lg flex items-center justify-center`}>
                  <app.icon className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs">{app.name}</span>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Customize Watch Face */}
        <Link to="/watch/faces">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg text-sm"
          >
            Customize Watch Face
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
