import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { 
  MapPin, Clock, Bell, AlertTriangle, History, Settings, 
  Battery, Wifi, Signal, User, LogOut, UserPlus, Zap, 
  Activity, Shield, ChevronRight, Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [showAddChild, setShowAddChild] = useState(false);
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [childId, setChildId] = useState('');
  
  const { 
    child, 
    status, 
    battery, 
    gpsSignal, 
    lastSynced, 
    alerts, 
    returnTime, 
    sosActive,
    logout,
    currentLocation,
    addChild,
    bandRemoved,
    setBandRemoved,
    safeZones,
    soundAlertsEnabled,
    addAlert
  } = useApp();

  const unreadAlerts = alerts.filter(a => !a.read).length;

  const statusConfig = {
    'On Time': {
      gradient: 'from-emerald-400 via-teal-400 to-cyan-400',
      icon: '✓',
      emoji: '😊',
      text: 'All Good!'
    },
    'Reminder': {
      gradient: 'from-amber-400 via-yellow-400 to-orange-400',
      icon: '⏰',
      emoji: '⏱️',
      text: 'Almost Time'
    },
    'Late': {
      gradient: 'from-orange-500 via-red-500 to-pink-500',
      icon: '⚠️',
      emoji: '😰',
      text: 'Running Late'
    },
    'Tracking': {
      gradient: 'from-red-600 via-pink-600 to-fuchsia-600',
      icon: '📍',
      emoji: '🚨',
      text: 'Tracking Active'
    }
  };

  const currentStatus = statusConfig[status];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (childName && childAge && childId) {
      addChild({
        id: childId,
        name: childName,
        age: parseInt(childAge),
        photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop'
      });
      setShowAddChild(false);
    }
  };

  if (!child) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full relative z-10"
        >
          <div className="text-center mb-8">
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-24 h-24 mx-auto mb-4"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/50">
                <UserPlus className="w-12 h-12 text-white" />
              </div>
            </motion.div>
            <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              No Child Added Yet
            </h2>
            <p className="text-gray-600">Link your child's smartwatch to begin monitoring</p>
          </div>

          <motion.div
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/60 shadow-2xl shadow-purple-500/20"
          >
            <form onSubmit={handleAddChild}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-500" />
                    Child's Name
                  </label>
                  <input
                    type="text"
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="Emma"
                    className="w-full px-4 py-4 bg-gray-50/80 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-500" />
                    Age
                  </label>
                  <input
                    type="number"
                    min="4"
                    max="16"
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    placeholder="8"
                    className="w-full px-4 py-4 bg-gray-50/80 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-purple-500" />
                    Watch ID / Band ID
                  </label>
                  <input
                    type="text"
                    value={childId}
                    onChange={(e) => setChildId(e.target.value)}
                    placeholder="SW-001234"
                    className="w-full px-4 py-4 bg-gray-50/80 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                    <span>💡</span>
                    Enter the unique ID from your child's smartwatch
                  </p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full mt-6 py-4 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white rounded-2xl shadow-lg shadow-purple-500/50 font-semibold flex items-center justify-center gap-2"
              >
                <Shield className="w-5 h-5" />
                Link Child's Watch
              </motion.button>
            </form>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/80 backdrop-blur-lg rounded-2xl border border-white/60 shadow-lg"
          >
            <LogOut className="w-4 h-4" />
            <span className="font-semibold">Logout</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6 pb-24 md:pb-8 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl sm:text-4xl font-bold mb-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 sm:gap-2">
              <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              Monitoring {child.name}'s safety
            </p>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="hidden md:flex items-center gap-2 px-5 py-3 bg-white/80 backdrop-blur-lg rounded-full border border-white/60 shadow-xl hover:shadow-2xl transition-shadow"
          >
            <LogOut className="w-4 h-4 text-red-500" />
            <span className="text-sm font-semibold">Logout</span>
          </motion.button>
        </div>

        {/* SOS Alert Banner */}
        <AnimatePresence>
          {sosActive && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="mb-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 animate-pulse"></div>
              <div className="relative p-6 rounded-3xl shadow-2xl shadow-red-500/50">
                <div className="flex items-center gap-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                  >
                    <AlertTriangle className="w-8 h-8 text-white" />
                  </motion.div>
                  <div className="flex-1 text-white">
                    <h3 className="text-2xl font-bold mb-1">🚨 SOS EMERGENCY ALERT!</h3>
                    <p className="text-lg">{child.name} needs immediate help!</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/sos')}
                    className="px-6 py-3 bg-white text-red-600 rounded-2xl shadow-lg font-bold"
                  >
                    View Details →
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Child Info Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/60 shadow-2xl shadow-purple-500/20 mb-6 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-6">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full blur-lg opacity-50"></div>
              <img
                src={child.photoUrl}
                alt={child.name}
                className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </motion.div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                {child.name}
              </h2>
              <p className="text-xl text-gray-600 mb-3 flex items-center justify-center md:justify-start gap-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                {child.age} years old
              </p>
              <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                Return time: <span className="font-semibold text-purple-600">{returnTime}</span>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className={`px-8 py-4 bg-gradient-to-r ${currentStatus.gradient} text-white rounded-3xl shadow-2xl text-center min-w-[160px]`}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl mb-2"
              >
                {currentStatus.emoji}
              </motion.div>
              <div className="text-sm font-semibold opacity-90">Status</div>
              <div className="text-xl font-bold">{currentStatus.text}</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Status Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {/* Battery */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl relative overflow-hidden group"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${battery < 30 ? 'from-red-400 to-pink-400' : 'from-emerald-400 to-teal-400'} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-xl ${battery < 30 ? 'bg-red-100' : 'bg-emerald-100'}`}>
                <Battery className={`w-6 h-6 ${battery < 30 ? 'text-red-500' : 'text-emerald-500'}`} />
              </div>
              <span className="text-sm font-semibold text-gray-600">Battery</span>
            </div>
            <div className="text-3xl font-bold mb-3">{Math.round(battery)}%</div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${battery}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`h-full rounded-full ${battery < 30 ? 'bg-gradient-to-r from-red-500 to-pink-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`}
              />
            </div>
          </motion.div>

          {/* GPS Signal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-xl bg-blue-100">
                <Signal className="w-6 h-6 text-blue-500" />
              </div>
              <span className="text-sm font-semibold text-gray-600">GPS Signal</span>
            </div>
            <div className="text-3xl font-bold mb-3">{gpsSignal}</div>
            <div className="flex gap-2">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`flex-1 rounded-full origin-bottom ${
                    (gpsSignal === 'Strong' && i <= 3) ||
                    (gpsSignal === 'Medium' && i <= 2) ||
                    (gpsSignal === 'Weak' && i <= 1)
                      ? 'bg-gradient-to-t from-blue-500 to-cyan-400'
                      : 'bg-gray-200'
                  }`}
                  style={{ height: `${i * 8}px` }}
                />
              ))}
            </div>
          </motion.div>

          {/* Last Synced */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="flex items-center gap-3 mb-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="p-2 rounded-xl bg-purple-100"
              >
                <Wifi className="w-6 h-6 text-purple-500" />
              </motion.div>
              <span className="text-sm font-semibold text-gray-600">Last Synced</span>
            </div>
            <div className="text-lg font-bold">
              {formatDistanceToNow(new Date(lastSynced), { addSuffix: true })}
            </div>
          </motion.div>

          {/* Alerts Count */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -5 }}
            onClick={() => navigate('/alerts')}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 border border-white/60 shadow-xl relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-pink-400 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-xl bg-orange-100 relative">
                <Bell className="w-6 h-6 text-orange-500" />
                {unreadAlerts > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {unreadAlerts}
                  </div>
                )}
              </div>
              <span className="text-sm font-semibold text-gray-600">Alerts</span>
            </div>
            <div className="text-3xl font-bold mb-1">{unreadAlerts}</div>
            <div className="text-xs text-gray-500">Unread</div>
          </motion.div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Live Location',
              description: `Track ${child.name} in real-time`,
              icon: MapPin,
              gradient: 'from-blue-500 via-cyan-500 to-teal-500',
              path: '/map',
              emoji: '🗺️',
              info: currentLocation ? `${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}` : null
            },
            {
              title: 'Alerts',
              description: 'View all notifications',
              icon: Bell,
              gradient: 'from-orange-500 via-amber-500 to-yellow-500',
              path: '/alerts',
              emoji: '🔔',
              badge: unreadAlerts > 0 ? unreadAlerts : null
            },
            {
              title: 'Set Return Time',
              description: 'Manage return schedule',
              icon: Clock,
              gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
              path: '/set-time',
              emoji: '⏰',
              info: returnTime
            },
            {
              title: 'History',
              description: 'View past activities',
              icon: History,
              gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
              path: '/history',
              emoji: '📊',
              info: `${alerts.length} events`
            },
            {
              title: 'SOS Emergency',
              description: 'Emergency alerts & history',
              icon: AlertTriangle,
              gradient: 'from-red-500 via-pink-500 to-rose-500',
              path: '/sos',
              emoji: '🚨',
              pulse: sosActive
            },
            {
              title: 'Settings',
              description: 'App preferences',
              icon: Settings,
              gradient: 'from-gray-500 via-slate-500 to-zinc-500',
              path: '/settings',
              emoji: '⚙️'
            },
          ].map((action, idx) => (
            <motion.button
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(action.path)}
              className={`bg-gradient-to-br ${action.gradient} text-white rounded-3xl p-6 shadow-2xl text-left relative overflow-hidden group ${action.pulse ? 'animate-pulse' : ''}`}
            >
              <div className="absolute top-0 right-0 text-8xl opacity-10 -mr-6 -mt-6 transform rotate-12">
                {action.emoji}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                    <action.icon className="w-7 h-7" />
                  </div>
                  {action.badge && (
                    <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-bold">
                      {action.badge}
                    </div>
                  )}
                  <ChevronRight className="w-6 h-6 opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{action.title}</h3>
                <p className="text-sm opacity-90 mb-3">{action.description}</p>
                {action.info && (
                  <div className="text-xs font-mono bg-white/20 backdrop-blur-sm px-3 py-2 rounded-lg inline-block">
                    {action.info}
                  </div>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}