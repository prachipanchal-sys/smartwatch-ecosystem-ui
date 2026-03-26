import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ChevronLeft, MapPin, Clock, AlertTriangle, History as HistoryIcon, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDistanceToNow, format } from 'date-fns';

export default function History() {
  const navigate = useNavigate();
  const { history, child } = useApp();
  const [filter, setFilter] = useState<'all' | 'location' | 'reminder' | 'late' | 'sos'>('all');
  const [showExportMessage, setShowExportMessage] = useState(false);
  const [showClearMessage, setShowClearMessage] = useState(false);

  const filteredHistory = filter === 'all' 
    ? history 
    : history.filter(h => h.type === filter);

  const historyIcons = {
    location: MapPin,
    reminder: Clock,
    late: AlertTriangle,
    sos: AlertTriangle
  };

  const historyColors = {
    location: 'from-blue-400 to-cyan-400',
    reminder: 'from-yellow-400 to-orange-400',
    late: 'from-orange-400 to-red-400',
    sos: 'from-red-500 to-pink-500'
  };

  const filterOptions = [
    { value: 'all', label: 'All Events' },
    { value: 'location', label: 'Location' },
    { value: 'reminder', label: 'Reminders' },
    { value: 'late', label: 'Late Alerts' },
    { value: 'sos', label: 'SOS' }
  ];

  const handleExport = () => {
    setShowExportMessage(true);
    setTimeout(() => setShowExportMessage(false), 3000);
    // In a real app, this would export to CSV or PDF
    console.log('Exporting history:', history);
  };

  const handleClearOld = () => {
    if (confirm('Are you sure you want to clear events older than 30 days?')) {
      setShowClearMessage(true);
      setTimeout(() => setShowClearMessage(false), 3000);
      // In a real app, this would clear old history items
      console.log('Clearing old events');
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
            <h1 className="text-3xl bg-gradient-to-r from-teal-400 to-green-400 bg-clip-text text-transparent">
              Activity History
            </h1>
            <p className="text-gray-600">View {child?.name}'s past activities</p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-4 border border-white/30 shadow-xl text-center"
          >
            <p className="text-2xl font-semibold">{history.length}</p>
            <p className="text-sm text-gray-600">Total Events</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-4 border border-white/30 shadow-xl text-center"
          >
            <p className="text-2xl font-semibold">{history.filter(h => h.type === 'reminder').length}</p>
            <p className="text-sm text-gray-600">Reminders</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-4 border border-white/30 shadow-xl text-center"
          >
            <p className="text-2xl font-semibold">{history.filter(h => h.type === 'late').length}</p>
            <p className="text-sm text-gray-600">Late Alerts</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-4 border border-white/30 shadow-xl text-center"
          >
            <p className="text-2xl font-semibold text-red-500">{history.filter(h => h.type === 'sos').length}</p>
            <p className="text-sm text-gray-600">SOS Events</p>
          </motion.div>
        </div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-4 border border-white/30 shadow-xl mb-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <Filter className="w-5 h-5 text-gray-600" />
            <span className="text-sm text-gray-600">Filter by</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(option.value as any)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  filter === option.value
                    ? 'bg-gradient-to-r from-teal-400 to-green-400 text-white shadow-lg'
                    : 'bg-white/50 hover:bg-white'
                }`}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* History Timeline */}
        {filteredHistory.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-12 border border-white/30 shadow-xl text-center"
          >
            <HistoryIcon className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl mb-2">No History</h2>
            <p className="text-gray-600">No events found for the selected filter.</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredHistory.map((item, idx) => {
              const Icon = historyIcons[item.type];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${historyColors[item.type]} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="font-semibold mb-1">
                            {item.type === 'location' && '📍 Location Update'}
                            {item.type === 'reminder' && '🔔 Reminder Sent'}
                            {item.type === 'late' && '⚠️ Late Alert'}
                            {item.type === 'sos' && '🚨 SOS Emergency'}
                          </h3>
                          <p className="text-gray-700">{item.message}</p>
                        </div>
                        <div className="text-right text-sm text-gray-500 whitespace-nowrap">
                          <p>{formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}</p>
                          <p className="text-xs mt-1">{format(new Date(item.timestamp), 'MMM d, h:mm a')}</p>
                        </div>
                      </div>

                      {/* Location if available */}
                      {item.location && (
                        <div className="flex items-center gap-2 text-sm text-gray-500 mt-3 p-3 bg-gray-50 rounded-xl">
                          <MapPin className="w-4 h-4" />
                          <span className="font-mono text-xs">
                            {item.location.lat.toFixed(6)}, {item.location.lng.toFixed(6)}
                          </span>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/map')}
                            className="ml-auto px-3 py-1 bg-blue-500 text-white rounded-full text-xs"
                          >
                            View
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Export/Clear Options */}
        {history.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
          >
            <h3 className="text-lg mb-4">History Management</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleExport}
                className="px-6 py-3 bg-gradient-to-r from-blue-400 to-cyan-400 text-white rounded-2xl shadow-lg"
              >
                Export History
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleClearOld}
                className="px-6 py-3 bg-gradient-to-r from-gray-400 to-gray-600 text-white rounded-2xl shadow-lg"
              >
                Clear Old Events
              </motion.button>
            </div>
            {showExportMessage && (
              <div className="mt-4 text-sm text-green-500">
                History exported successfully!
              </div>
            )}
            {showClearMessage && (
              <div className="mt-4 text-sm text-red-500">
                Old events cleared successfully!
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}