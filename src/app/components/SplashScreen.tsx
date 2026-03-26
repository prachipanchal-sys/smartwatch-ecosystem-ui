import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Shield, Heart, MapPin } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-white rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-300 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-md">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 20,
            delay: 0.2
          }}
          className="relative w-32 h-32 mx-auto mb-8"
        >
          <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl flex items-center justify-center transform rotate-6">
            <span className="text-6xl">⌚</span>
          </div>
          
          {/* Floating icons */}
          <motion.div
            initial={{ scale: 0, x: -50, y: -50 }}
            animate={{ scale: 1, x: 0, y: 0 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute -top-3 -left-3 w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center shadow-xl"
          >
            <Heart className="w-6 h-6 text-white" fill="white" />
          </motion.div>
          
          <motion.div
            initial={{ scale: 0, x: 50, y: -50 }}
            animate={{ scale: 1, x: 0, y: 0 }}
            transition={{ delay: 0.6, type: "spring" }}
            className="absolute -top-3 -right-3 w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center shadow-xl"
          >
            <Shield className="w-6 h-6 text-white" />
          </motion.div>
          
          <motion.div
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 0.7, type: "spring" }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-xl"
          >
            <MapPin className="w-6 h-6 text-white" />
          </motion.div>
        </motion.div>

        {/* App Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-6xl font-bold text-white mb-4"
        >
          KidWatch
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xl text-white/90 mb-12"
        >
          Keep your child safe & connected
        </motion.p>

        {/* Loading bar */}
        <div className="w-full max-w-xs mx-auto">
          <div className="h-2 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-white rounded-full shadow-lg"
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-sm text-white/80 mt-4"
          >
            Loading safety features...
          </motion.p>
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-12 flex justify-center gap-6"
        >
          {[
            { icon: '📍', label: 'Live GPS' },
            { icon: '🚨', label: 'SOS' },
            { icon: '🔔', label: 'Alerts' },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6 + idx * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl mb-2">{feature.icon}</div>
              <div className="text-xs text-white/80 font-semibold">{feature.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
