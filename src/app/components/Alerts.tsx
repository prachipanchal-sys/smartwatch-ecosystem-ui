import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Bell, AlertTriangle, Clock, MapPin, Trash2, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDistanceToNow } from 'date-fns';

export default function Alerts() {
  const navigate = useNavigate();
  const { alerts, markAlertAsRead, clearAllAlerts, child } = useApp();

  const unreadCount = alerts.filter(a => !a.read).length;

  const alertIcons = {
    reminder: Clock,
    late: AlertTriangle,
    sos: AlertTriangle,
    tracking: MapPin
  };

  const alertColors = {
    reminder: 'from-yellow-400 to-orange-400',
    late: 'from-orange-400 to-red-400',
    sos: 'from-red-500 to-pink-500',
    tracking: 'from-purple-400 to-pink-400'
  };

  return (
    <div className="min-h-screen p-4 md:p-6 pb-24">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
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
              <h1 className="text-3xl bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
                Alerts & Notifications
              </h1>
              <p className="text-gray-600">
                {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
              </p>
            </div>
          </div>
          {alerts.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={clearAllAlerts}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full shadow-lg"
            >
              <Trash2 className="w-4 h-4" />
              <span className="text-sm">Clear All</span>
            </motion.button>
          )}
        </div>

        {/* Empty State */}
        {alerts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-12 border border-white/30 shadow-xl text-center"
          >
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-400 to-teal-400 rounded-full flex items-center justify-center">
              <CheckCheck className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl mb-2">No Notifications</h2>
            <p className="text-gray-600">You're all caught up! {child?.name} is safe and sound.</p>
          </motion.div>
        ) : (
          /* Alerts List */
          <div className="space-y-4">
            {alerts.map((alert, idx) => {
              const Icon = alertIcons[alert.type];
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => markAlertAsRead(alert.id)}
                  className={`bg-white/70 backdrop-blur-lg rounded-3xl p-6 border shadow-xl cursor-pointer transition-all ${
                    alert.read 
                      ? 'border-white/30 opacity-75' 
                      : 'border-orange-300 shadow-orange-200'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${alertColors[alert.type]} flex items-center justify-center flex-shrink-0 ${
                      alert.type === 'sos' ? 'animate-pulse' : ''
                    }`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className={`text-lg ${alert.read ? 'text-gray-600' : ''}`}>
                          {alert.type === 'reminder' && '🔔 Reminder'}
                          {alert.type === 'late' && '⚠️ Late Alert'}
                          {alert.type === 'sos' && '🚨 SOS Emergency'}
                          {alert.type === 'tracking' && '📍 Tracking Active'}
                        </h3>
                        <span className="text-sm text-gray-500 whitespace-nowrap">
                          {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                        </span>
                      </div>
                      <p className={`mb-3 ${alert.read ? 'text-gray-500' : 'text-gray-700'}`}>
                        {alert.message}
                      </p>

                      {/* Location if available */}
                      {alert.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                          <MapPin className="w-4 h-4" />
                          <span className="font-mono">
                            {alert.location.lat.toFixed(6)}, {alert.location.lng.toFixed(6)}
                          </span>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex items-center gap-3">
                        {alert.location && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate('/map');
                            }}
                            className="px-4 py-2 bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-full text-sm shadow-lg"
                          >
                            View on Map
                          </motion.button>
                        )}
                        {alert.type === 'sos' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate('/sos');
                            }}
                            className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full text-sm shadow-lg"
                          >
                            View SOS Details
                          </motion.button>
                        )}
                        {!alert.read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              markAlertAsRead(alert.id);
                            }}
                            className="text-sm text-purple-500 hover:text-purple-600"
                          >
                            Mark as Read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg mb-1">Push Notifications</h3>
              <p className="text-sm text-gray-600">Get instant alerts on your device</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/settings')}
              className="px-6 py-3 bg-gradient-to-r from-purple-400 to-pink-400 text-white rounded-2xl shadow-lg"
            >
              Settings
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
