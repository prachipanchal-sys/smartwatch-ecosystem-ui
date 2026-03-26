import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, AlertCircle, Phone, MapPin, Bell } from 'lucide-react';
import { useState } from 'react';

export default function WatchSafety() {
  const [sosActive, setSosActive] = useState(false);

  const handleSOS = () => {
    setSosActive(true);
    setTimeout(() => setSosActive(false), 3000);
  };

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
          <h1 className="text-3xl bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
            Safety
          </h1>
        </div>

        {/* SOS Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex justify-center mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSOS}
            animate={sosActive ? { scale: [1, 1.1, 1] } : {}}
            transition={sosActive ? { duration: 0.5, repeat: Infinity } : {}}
            className={`w-64 h-64 rounded-full ${
              sosActive
                ? 'bg-gradient-to-br from-red-500 to-orange-500'
                : 'bg-gradient-to-br from-orange-400 to-red-400'
            } shadow-2xl flex flex-col items-center justify-center text-white relative overflow-hidden`}
          >
            {sosActive && (
              <motion.div
                animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="absolute inset-0 bg-red-400 rounded-full"
              />
            )}
            <AlertCircle className="w-20 h-20 mb-4 relative z-10" />
            <span className="text-3xl relative z-10">SOS</span>
            <span className="text-sm mt-2 relative z-10">
              {sosActive ? 'Emergency Alert Sent!' : 'Press for Emergency'}
            </span>
          </motion.button>
        </motion.div>

        {/* Safety Features */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3>Emergency Call</h3>
                <p className="text-sm text-gray-600">Call parents instantly</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-2xl shadow-lg"
            >
              Call Mom
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-green-400 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3>Share Location</h3>
                <p className="text-sm text-gray-600">Send GPS location</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-gradient-to-r from-teal-400 to-green-400 text-white rounded-2xl shadow-lg"
            >
              Send Location
            </motion.button>
          </motion.div>
        </div>

        {/* Safety Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <h3 className="mb-4">Safety Features Active</h3>
          <div className="space-y-4">
            {[
              { label: 'Fall Detection', status: 'Active', color: 'green' },
              { label: 'Safe Zone Alerts', status: 'Active', color: 'green' },
              { label: 'Emergency Contacts', status: '3 Contacts', color: 'blue' },
              { label: 'Location Tracking', status: 'Active', color: 'green' },
            ].map((feature, idx) => (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.05 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <Bell className={`w-5 h-5 text-${feature.color}-500`} />
                  <span>{feature.label}</span>
                </div>
                <span className={`text-sm px-3 py-1 rounded-full bg-${feature.color}-100 text-${feature.color}-600`}>
                  {feature.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
