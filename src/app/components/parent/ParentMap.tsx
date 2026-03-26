import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, MapPin, Navigation, Home as HomeIcon, School, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

const SAFE_ZONES = [
  { name: 'Home', icon: HomeIcon, color: 'teal', lat: 40.7580, lng: -73.9855 },
  { name: 'School', icon: School, color: 'blue', lat: 40.7614, lng: -73.9776 },
  { name: 'Park', icon: ShoppingBag, color: 'green', lat: 40.7694, lng: -73.9794 },
];

export default function ParentMap() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/parent">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Dashboard</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
            Live Location Map
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
              style={{ height: '600px' }}
            >
              {/* Simulated Map */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-blue-50 to-purple-50" />
                
                {/* Grid Lines */}
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)',
                  backgroundSize: '50px 50px'
                }} />

                {/* Safe Zones */}
                {SAFE_ZONES.map((zone, idx) => (
                  <motion.div
                    key={zone.name}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + idx * 0.1 }}
                    className="absolute"
                    style={{
                      top: `${20 + idx * 25}%`,
                      left: `${30 + idx * 15}%`,
                    }}
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`w-40 h-40 rounded-full border-4 border-${zone.color}-400/30 bg-${zone.color}-400/10`}
                    />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className={`w-12 h-12 rounded-full bg-${zone.color}-400 flex items-center justify-center shadow-lg`}>
                        <zone.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Current Location */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center shadow-2xl border-4 border-white">
                      <div className="text-2xl">👧</div>
                    </div>
                    <motion.div
                      animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full bg-pink-400"
                    />
                  </div>
                </motion.div>

                {/* Movement Trail */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 0.5 }}
                    d="M 200,400 Q 250,300 300,350 T 400,320"
                    fill="none"
                    stroke="rgba(96, 165, 250, 0.5)"
                    strokeWidth="3"
                    strokeDasharray="5,5"
                  />
                </svg>

                {/* Map Controls */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center"
                  >
                    <Navigation className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center"
                  >
                    +
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center"
                  >
                    -
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Current Location */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
            >
              <h3 className="mb-4">Current Location</h3>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-red-400 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div>Central Park</div>
                  <div className="text-sm text-gray-600">New York, NY</div>
                  <div className="text-xs text-gray-500 mt-1">Updated 2 min ago</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GPS Accuracy</span>
                  <span className="text-green-600">±5 meters</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Speed</span>
                  <span>Walking (3 km/h)</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Battery</span>
                  <span>87%</span>
                </div>
              </div>
            </motion.div>

            {/* Safe Zones */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
            >
              <h3 className="mb-4">Safe Zones</h3>
              <div className="space-y-3">
                {SAFE_ZONES.map((zone) => (
                  <motion.div
                    key={zone.name}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedZone(zone.name)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all ${
                      selectedZone === zone.name
                        ? `bg-${zone.color}-100 border-2 border-${zone.color}-400`
                        : 'bg-gray-50 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-${zone.color}-400 flex items-center justify-center`}>
                        <zone.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div>{zone.name}</div>
                        <div className="text-xs text-gray-600">Radius: 200m</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-4 py-3 bg-gradient-to-r from-teal-400 to-blue-400 text-white rounded-2xl shadow-lg"
              >
                Add Safe Zone
              </motion.button>
            </motion.div>

            {/* Movement History */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
            >
              <h3 className="mb-4">Movement History</h3>
              <div className="space-y-3">
                {[
                  { time: '2:30 PM', location: 'Central Park', status: 'current' },
                  { time: '1:45 PM', location: 'School', status: 'past' },
                  { time: '8:00 AM', location: 'Home', status: 'past' },
                ].map((entry, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm">
                    <div className={`w-2 h-2 rounded-full ${entry.status === 'current' ? 'bg-green-400' : 'bg-gray-300'}`} />
                    <span className="text-gray-600">{entry.time}</span>
                    <span className="flex-1">{entry.location}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
