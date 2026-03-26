import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Clock, Save, AlertCircle, Sparkles, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SetReturnTime() {
  const navigate = useNavigate();
  const { returnTime, setReturnTime, gracePeriod, setGracePeriod, child } = useApp();
  
  const [hours, setHours] = useState(returnTime.split(':')[0]);
  const [minutes, setMinutes] = useState(returnTime.split(':')[1]);
  const [tempGracePeriod, setTempGracePeriod] = useState(gracePeriod);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    const newTime = `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`;
    setReturnTime(newTime);
    setGracePeriod(tempGracePeriod);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      navigate('/dashboard');
    }, 2000);
  };

  const quickTimes = [
    { label: 'After School', time: '15:30', emoji: '🎒' },
    { label: 'Evening', time: '18:00', emoji: '🌆' },
    { label: 'Dinner Time', time: '19:00', emoji: '🍽️' },
    { label: 'Before Dark', time: '17:30', emoji: '🌅' },
  ];

  const setQuickTime = (time: string) => {
    const [h, m] = time.split(':');
    setHours(h);
    setMinutes(m);
  };

  return (
    <div className="min-h-screen p-3 sm:p-4 md:p-6 pb-24 md:pb-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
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
            <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent truncate">
              ⏰ Set Return Time
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 flex items-center gap-1 sm:gap-2 truncate">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
              When should {child?.name} be home?
            </p>
          </div>
        </div>

        {/* Success Message */}
        <AnimatePresence>
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="mb-6 p-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-3xl shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 text-9xl opacity-10 -mr-8 -mt-8">✓</div>
              <div className="relative z-10 flex items-center gap-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                >
                  <CheckCircle className="w-8 h-8" />
                </motion.div>
                <div>
                  <p className="text-2xl font-bold">Time Updated!</p>
                  <p className="text-sm opacity-90">Notification sent to {child?.name}'s watch</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Current Return Time Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-white rounded-3xl p-8 shadow-2xl shadow-purple-500/50 mb-6 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 text-9xl opacity-10 -mr-8 -mt-8">⏰</div>
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative z-10"
          >
            <Clock className="w-16 h-16 mx-auto mb-4 opacity-90" />
            <p className="text-sm font-semibold opacity-90 mb-2">Current Return Time</p>
            <p className="text-7xl font-bold mb-4">{returnTime}</p>
            <p className="text-sm opacity-90">Grace Period: {gracePeriod} minutes</p>
          </motion.div>
        </motion.div>

        {/* Time Picker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/60 shadow-2xl mb-6 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500"></div>
          
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-500" />
            Set New Time
          </h2>

          {/* Time Input */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 rounded-3xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
              <input
                type="number"
                min="0"
                max="23"
                value={hours}
                onChange={(e) => setHours(e.target.value.slice(0, 2))}
                className="relative w-32 text-6xl font-bold text-center bg-gradient-to-br from-purple-50 to-pink-50 border-4 border-purple-300 rounded-3xl py-6 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:border-purple-500 transition-all"
              />
              <p className="text-xs text-gray-500 text-center mt-2 font-semibold">Hours</p>
            </div>
            
            <span className="text-6xl font-bold text-purple-500 animate-pulse">:</span>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 rounded-3xl blur opacity-0 group-hover:opacity-30 transition-opacity"></div>
              <input
                type="number"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value.slice(0, 2))}
                className="relative w-32 text-6xl font-bold text-center bg-gradient-to-br from-purple-50 to-pink-50 border-4 border-purple-300 rounded-3xl py-6 focus:outline-none focus:ring-4 focus:ring-purple-400 focus:border-purple-500 transition-all"
              />
              <p className="text-xs text-gray-500 text-center mt-2 font-semibold">Minutes</p>
            </div>
          </div>

          {/* Quick Time Buttons */}
          <div>
            <p className="text-sm font-semibold text-gray-600 mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              Quick Select
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {quickTimes.map((qt) => (
                <motion.button
                  key={qt.label}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuickTime(qt.time)}
                  className="px-5 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl shadow-lg text-sm font-semibold relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative z-10">
                    <p className="text-2xl mb-1">{qt.emoji}</p>
                    <p className="opacity-90">{qt.label}</p>
                    <p className="font-bold text-lg">{qt.time}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Grace Period */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/60 shadow-2xl mb-6 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>
          
          <div className="flex items-start gap-3 mb-6">
            <div className="p-3 bg-orange-100 rounded-2xl">
              <AlertCircle className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">Grace Period</h2>
              <p className="text-sm text-gray-600">
                Extra time allowed after return time before "Late" status changes to "Tracking Mode"
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <input
              type="range"
              min="5"
              max="60"
              step="5"
              value={tempGracePeriod}
              onChange={(e) => setTempGracePeriod(Number(e.target.value))}
              className="flex-1 h-3 bg-gradient-to-r from-orange-200 to-amber-200 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-7 [&::-webkit-slider-thumb]:h-7 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-orange-500 [&::-webkit-slider-thumb]:to-amber-500 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white"
            />
            <div className="w-24 text-center bg-gradient-to-br from-orange-500 to-amber-500 text-white rounded-2xl p-4 shadow-lg">
              <p className="text-3xl font-bold">{tempGracePeriod}</p>
              <p className="text-xs font-semibold">minutes</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[5, 10, 15, 30].map((val) => (
              <motion.button
                key={val}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTempGracePeriod(val)}
                className={`px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                  tempGracePeriod === val
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                {val}m
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Save Button */}
        <motion.button
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="w-full py-5 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 text-white rounded-3xl shadow-2xl shadow-purple-500/50 font-bold text-xl flex items-center justify-center gap-3 relative overflow-hidden group"
        >
          <span className="relative z-10 flex items-center gap-3">
            <Save className="w-6 h-6" />
            Save Return Time
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </motion.button>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-3xl border-2 border-blue-200/50 shadow-lg"
        >
          <p className="text-sm text-blue-900 flex items-start gap-2">
            <span className="text-2xl">💡</span>
            <span>
              <strong>Smart Reminder:</strong> {child?.name} will receive a friendly reminder 30 minutes before the return time. 
              You'll get an instant alert if they're running late.
            </span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}