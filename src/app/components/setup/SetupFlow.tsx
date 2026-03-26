import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Bluetooth, Wifi, Satellite, Signal, Check, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const SETUP_STEPS = [
  {
    id: 1,
    title: 'Power On Watch',
    description: 'Press and hold the power button for 3 seconds',
    icon: '⚡',
    color: 'from-blue-400 to-cyan-400',
  },
  {
    id: 2,
    title: 'Scan QR Code',
    description: 'Use your phone camera to scan the QR code on watch',
    icon: '📱',
    color: 'from-purple-400 to-pink-400',
  },
  {
    id: 3,
    title: 'Pair Bluetooth',
    description: 'Enable Bluetooth and connect to KidsWatch-Emma',
    icon: <Bluetooth className="w-12 h-12 text-white" />,
    color: 'from-teal-400 to-green-400',
  },
  {
    id: 4,
    title: 'Connect WiFi',
    description: 'Select your WiFi network and enter password',
    icon: <Wifi className="w-12 h-12 text-white" />,
    color: 'from-orange-400 to-yellow-400',
  },
  {
    id: 5,
    title: 'Activate SIM Card',
    description: 'Insert SIM card and activate LTE connection',
    icon: <Signal className="w-12 h-12 text-white" />,
    color: 'from-pink-400 to-rose-400',
  },
  {
    id: 6,
    title: 'Enable GPS',
    description: 'Allow location tracking for safety features',
    icon: <Satellite className="w-12 h-12 text-white" />,
    color: 'from-indigo-400 to-purple-400',
  },
];

export default function SetupFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleCompleteStep = () => {
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }
    if (currentStep < SETUP_STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const currentStepData = SETUP_STEPS[currentStep - 1];
  const isLastStep = currentStep === SETUP_STEPS.length;
  const allCompleted = completedSteps.length === SETUP_STEPS.length;

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg"
            >
              <Home className="w-4 h-4" />
              <span className="text-sm">Home</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-blue-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
            Setup & Connection
          </h1>
          <div className="w-24" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Setup Steps Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl sticky top-8"
            >
              <h3 className="mb-6">Setup Progress</h3>
              <div className="space-y-4">
                {SETUP_STEPS.map((step, idx) => {
                  const isCompleted = completedSteps.includes(step.id);
                  const isCurrent = currentStep === step.id;

                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setCurrentStep(step.id)}
                      className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                        isCurrent
                          ? 'bg-blue-100 border-2 border-blue-400'
                          : isCompleted
                          ? 'bg-green-50'
                          : 'bg-gray-50'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isCompleted
                            ? 'bg-green-400'
                            : isCurrent
                            ? `bg-gradient-to-br ${step.color}`
                            : 'bg-gray-300'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-6 h-6 text-white" />
                        ) : (
                          <span className="text-white">{step.id}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm truncate ${isCurrent ? 'font-medium' : ''}`}>
                          {step.title}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="text-blue-600">{Math.round((completedSteps.length / SETUP_STEPS.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(completedSteps.length / SETUP_STEPS.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-blue-400 to-purple-400"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Main Setup Area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {!allCompleted ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 border border-white/30 shadow-xl"
                >
                  {/* Step Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${currentStepData.color} flex items-center justify-center mb-6 mx-auto`}
                  >
                    {typeof currentStepData.icon === 'string' ? (
                      <div className="text-5xl">{currentStepData.icon}</div>
                    ) : (
                      currentStepData.icon
                    )}
                  </motion.div>

                  {/* Step Info */}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl mb-3">
                      Step {currentStep}: {currentStepData.title}
                    </h2>
                    <p className="text-gray-600 text-lg">{currentStepData.description}</p>
                  </div>

                  {/* Visual Indicator */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 mb-8"
                  >
                    <div className="flex justify-center">
                      {currentStep === 1 && (
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="text-8xl"
                        >
                          ⌚
                        </motion.div>
                      )}
                      {currentStep === 2 && (
                        <motion.div
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-48 h-48 bg-white rounded-2xl shadow-lg flex items-center justify-center"
                        >
                          <div className="text-6xl">📷</div>
                        </motion.div>
                      )}
                      {currentStep === 3 && (
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="relative"
                        >
                          <Bluetooth className="w-32 h-32 text-blue-400" />
                          <motion.div
                            animate={{ scale: [0, 1.5], opacity: [1, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute inset-0 border-4 border-blue-400 rounded-full"
                          />
                        </motion.div>
                      )}
                      {currentStep === 4 && (
                        <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Wifi className="w-32 h-32 text-orange-400" />
                        </motion.div>
                      )}
                      {currentStep === 5 && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        >
                          <Signal className="w-32 h-32 text-pink-400" />
                        </motion.div>
                      )}
                      {currentStep === 6 && (
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        >
                          <Satellite className="w-32 h-32 text-purple-400" />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>

                  {/* Action Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCompleteStep}
                    className={`w-full py-4 bg-gradient-to-r ${currentStepData.color} text-white rounded-2xl shadow-lg flex items-center justify-center gap-2 text-lg`}
                  >
                    <span>{isLastStep ? 'Complete Setup' : 'Next Step'}</span>
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-br from-green-400 to-teal-400 rounded-3xl p-12 shadow-xl text-white text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="w-32 h-32 rounded-full bg-white flex items-center justify-center mx-auto mb-6"
                  >
                    <Check className="w-20 h-20 text-green-400" />
                  </motion.div>
                  <h2 className="text-4xl mb-4">Setup Complete! 🎉</h2>
                  <p className="text-xl mb-8 text-white/90">
                    Your KidsWatch is now fully configured and ready to use!
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Link to="/watch">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white text-green-600 rounded-2xl shadow-lg"
                      >
                        Open Watch Interface
                      </motion.button>
                    </Link>
                    <Link to="/parent">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white/20 backdrop-blur-lg text-white rounded-2xl border-2 border-white"
                      >
                        Open Parent App
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Connection Indicators */}
            {!allCompleted && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl"
              >
                <h3 className="mb-4">Connection Status</h3>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: 'Bluetooth', icon: Bluetooth, active: completedSteps.includes(3), color: 'blue' },
                    { label: 'WiFi', icon: Wifi, active: completedSteps.includes(4), color: 'orange' },
                    { label: 'LTE', icon: Signal, active: completedSteps.includes(5), color: 'pink' },
                    { label: 'GPS', icon: Satellite, active: completedSteps.includes(6), color: 'purple' },
                  ].map((conn) => (
                    <div
                      key={conn.label}
                      className={`p-4 rounded-2xl text-center ${
                        conn.active ? `bg-${conn.color}-100` : 'bg-gray-50'
                      }`}
                    >
                      <conn.icon
                        className={`w-8 h-8 mx-auto mb-2 ${
                          conn.active ? `text-${conn.color}-400` : 'text-gray-300'
                        }`}
                      />
                      <div className="text-xs">{conn.label}</div>
                      <div className={`text-xs mt-1 ${conn.active ? 'text-green-600' : 'text-gray-400'}`}>
                        {conn.active ? 'Connected' : 'Pending'}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
