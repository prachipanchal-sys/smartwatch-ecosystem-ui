import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ChevronLeft, AlertTriangle, MapPin, Phone, MessageSquare, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDistanceToNow } from 'date-fns';

export default function SOSEmergency() {
  const navigate = useNavigate();
  const { sosActive, clearSOS, child, currentLocation, alerts, history, triggerSOS } = useApp();

  const sosAlerts = alerts.filter(a => a.type === 'sos');
  const sosHistory = history.filter(h => h.type === 'sos');

  const handleTestSOS = () => {
    if (currentLocation && !sosActive) {
      triggerSOS(currentLocation);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </motion.button>
          <div>
            <h1 className="text-3xl bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
              SOS Emergency
            </h1>
            <p className="text-gray-600">Emergency alerts and response</p>
          </div>
        </div>

        {/* Active SOS Alert */}
        {sosActive ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 bg-gradient-to-br from-red-500 to-pink-500 text-white rounded-3xl p-8 shadow-2xl"
          >
            <div className="text-center mb-6">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
                className="w-24 h-24 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center"
              >
                <AlertTriangle className="w-12 h-12" />
              </motion.div>
              <h2 className="text-3xl mb-2">🚨 ACTIVE SOS ALERT</h2>
              <p className="text-xl opacity-90">{child?.name} needs immediate help!</p>
            </div>

            {/* Current Location */}
            {currentLocation && (
              <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-6 h-6" />
                  <h3 className="text-lg">Current Location</h3>
                </div>
                <p className="font-mono text-sm mb-2">
                  {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                </p>
                <p className="text-sm opacity-90">San Francisco, CA (Near School)</p>
              </div>
            )}

            {/* Emergency Actions */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/map')}
                className="bg-white text-red-500 rounded-2xl p-4 shadow-xl text-center"
              >
                <MapPin className="w-8 h-8 mx-auto mb-2" />
                <p className="font-semibold">View Map</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-red-500 rounded-2xl p-4 shadow-xl text-center"
              >
                <Phone className="w-8 h-8 mx-auto mb-2" />
                <p className="font-semibold">Call 911</p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-red-500 rounded-2xl p-4 shadow-xl text-center"
              >
                <MessageSquare className="w-8 h-8 mx-auto mb-2" />
                <p className="font-semibold">Message</p>
              </motion.button>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={clearSOS}
              className="w-full py-4 bg-white text-red-500 rounded-2xl shadow-xl text-lg font-semibold"
            >
              Clear SOS Alert
            </motion.button>
          </motion.div>
        ) : (
          /* No Active SOS */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-xl mb-6 text-center"
          >
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-green-400 to-teal-400 rounded-full flex items-center justify-center">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl mb-2">No Active Emergencies</h2>
            <p className="text-gray-600 mb-6">{child?.name} is safe. SOS feature is ready if needed.</p>
            
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
              <h3 className="text-lg mb-2">How SOS Works</h3>
              <ul className="text-sm text-gray-700 text-left space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>{child?.name} presses and holds the SOS button on their watch for 3 seconds</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>You receive an immediate high-priority alert with their live location</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>Location tracking switches to continuous mode (every 5 seconds)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500">•</span>
                  <span>Emergency contacts are automatically notified</span>
                </li>
              </ul>
            </div>
          </motion.div>
        )}

        {/* Recent SOS Alerts */}
        {sosAlerts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6"
          >
            <h2 className="text-xl mb-4">Recent SOS Alerts</h2>
            <div className="space-y-3">
              {sosAlerts.slice(0, 5).map((alert) => (
                <div
                  key={alert.id}
                  className="bg-red-50 border border-red-200 rounded-2xl p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-semibold text-red-700 mb-1">{alert.message}</p>
                      <p className="text-sm text-gray-600">
                        {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                      </p>
                      {alert.location && (
                        <p className="text-xs text-gray-500 font-mono mt-2">
                          {alert.location.lat.toFixed(6)}, {alert.location.lng.toFixed(6)}
                        </p>
                      )}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate('/map')}
                      className="px-4 py-2 bg-red-500 text-white rounded-full text-sm shadow-lg whitespace-nowrap"
                    >
                      View Location
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* SOS History */}
        {sosHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
          >
            <h2 className="text-xl mb-4">SOS History</h2>
            <div className="space-y-3">
              {sosHistory.slice(0, 10).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-red-400 to-pink-400 rounded-full flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.message}</p>
                      <p className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                  {item.location && (
                    <button className="text-sm text-purple-500 hover:text-purple-600">
                      View
                    </button>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Emergency Contacts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <h2 className="text-xl mb-4">Emergency Contacts</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold">Parent (You)</p>
                <p className="text-sm text-gray-600">Primary Contact</p>
              </div>
              <Phone className="w-5 h-5 text-gray-400" />
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold">911</p>
                <p className="text-sm text-gray-600">Emergency Services</p>
              </div>
              <Phone className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/settings')}
            className="w-full mt-4 py-3 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-2xl shadow-lg"
          >
            Manage Emergency Contacts
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}