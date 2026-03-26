import { Link } from 'react-router';
import { Watch, Smartphone, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
          KidsWatch Pro
        </h1>
        <p className="text-xl text-gray-600">
          Smart Safety & Health Monitoring Ecosystem
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl w-full">
        <Link to="/watch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.1) 0%, rgba(167, 139, 250, 0.1) 100%)',
            }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center mb-4">
              <Watch className="w-8 h-8 text-white" />
            </div>
            <h2 className="mb-2">Kids Watch Interface</h2>
            <p className="text-gray-600">
              Explore the smartwatch UI with location, health tracking, games, and safety features
            </p>
          </motion.div>
        </Link>

        <Link to="/parent">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(45, 212, 191, 0.1) 0%, rgba(96, 165, 250, 0.1) 100%)',
            }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-blue-400 flex items-center justify-center mb-4">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <h2 className="mb-2">Parent Control App</h2>
            <p className="text-gray-600">
              Monitor location, health stats, manage settings, and stay connected with your child
            </p>
          </motion.div>
        </Link>

        <Link to="/setup">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(251, 191, 36, 0.1) 100%)',
            }}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center mb-4">
              <Settings className="w-8 h-8 text-white" />
            </div>
            <h2 className="mb-2">Setup & Connection</h2>
            <p className="text-gray-600">
              Guided setup flow for pairing the watch with parent's phone via Bluetooth and GPS
            </p>
          </motion.div>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-12 text-center text-gray-500"
      >
        <p className="text-sm">Premium Smartwatch Ecosystem • Kids Safety & Health • Real-time Monitoring</p>
      </motion.div>
    </div>
  );
}
