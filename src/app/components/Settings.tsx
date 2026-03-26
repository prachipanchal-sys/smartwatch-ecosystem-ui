import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';
import { 
  ChevronLeft, Bell, Clock, Shield, User, 
  LogOut, ChevronRight, Smartphone 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Settings() {
  const navigate = useNavigate();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [showUnlinkConfirm, setShowUnlinkConfirm] = useState(false);
  
  const { 
    child, 
    returnTime, 
    gracePeriod, 
    notificationsEnabled, 
    setNotificationsEnabled,
    logout,
    parentName
  } = useApp();

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/');
    }
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all history? This cannot be undone.')) {
      // In a real app, this would clear the history
      console.log('Clearing history...');
      alert('History cleared successfully!');
    }
  };

  const handleUnlinkWatch = () => {
    if (confirm('Are you sure you want to unlink your child\'s watch? You will need to link it again.')) {
      // In a real app, this would unlink the watch
      console.log('Unlinking watch...');
      alert('Watch unlinked successfully!');
    }
  };

  const settingsSections = [
    {
      title: 'Return Time Settings',
      icon: Clock,
      items: [
        {
          label: 'Default Return Time',
          value: returnTime,
          action: () => navigate('/set-time')
        },
        {
          label: 'Grace Period',
          value: `${gracePeriod} minutes`,
          action: () => navigate('/set-time')
        }
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        {
          label: 'Push Notifications',
          value: notificationsEnabled ? 'Enabled' : 'Disabled',
          toggle: true,
          checked: notificationsEnabled,
          action: () => setNotificationsEnabled(!notificationsEnabled)
        },
        {
          label: 'SOS Alerts',
          value: 'High Priority',
          action: () => {}
        },
        {
          label: 'Late Alerts',
          value: 'Enabled',
          action: () => {}
        },
        {
          label: 'Reminder Alerts',
          value: '30 min before',
          action: () => {}
        }
      ]
    },
    {
      title: 'Child Profile',
      icon: User,
      items: [
        {
          label: 'Child Name',
          value: child?.name || 'Not set',
          action: () => {}
        },
        {
          label: 'Age',
          value: child ? `${child.age} years` : 'Not set',
          action: () => {}
        },
        {
          label: 'Watch ID',
          value: child?.id || 'Not linked',
          action: () => {}
        }
      ]
    },
    {
      title: 'Safety & Privacy',
      icon: Shield,
      items: [
        {
          label: 'Location Accuracy',
          value: 'High',
          action: () => {}
        },
        {
          label: 'Auto-Refresh Interval',
          value: '5 seconds',
          action: () => {}
        },
        {
          label: 'Emergency Contacts',
          value: '2 contacts',
          action: () => {}
        },
        {
          label: 'Safe Zones',
          value: 'Home, School',
          action: () => {}
        }
      ]
    }
  ];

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
            <h1 className="text-3xl bg-gradient-to-r from-gray-600 to-gray-800 bg-clip-text text-transparent">
              Settings
            </h1>
            <p className="text-gray-600">Manage app preferences</p>
          </div>
        </div>

        {/* Parent Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-purple-400 to-pink-400 text-white rounded-3xl p-6 shadow-xl mb-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl mb-1">Welcome, {parentName}</h2>
              <p className="text-sm opacity-90">Parent Account</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-lg rounded-full"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIdx) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIdx * 0.1 }}
            className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <section.icon className="w-6 h-6 text-purple-500" />
              <h2 className="text-xl">{section.title}</h2>
            </div>

            <div className="space-y-1">
              {section.items.map((item, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.5)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={item.action}
                  className="w-full flex items-center justify-between p-4 rounded-2xl transition-all"
                >
                  <span className="text-gray-700">{item.label}</span>
                  <div className="flex items-center gap-3">
                    {item.toggle ? (
                      <div className={`w-12 h-7 rounded-full transition-colors ${
                        item.checked ? 'bg-green-500' : 'bg-gray-300'
                      }`}>
                        <motion.div
                          animate={{
                            x: item.checked ? 20 : 2
                          }}
                          className="w-5 h-5 bg-white rounded-full mt-1"
                        />
                      </div>
                    ) : (
                      <>
                        <span className="text-sm text-gray-500">{item.value}</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Smartphone className="w-6 h-6 text-purple-500" />
            <h2 className="text-xl">App Information</h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3">
              <span className="text-gray-700">App Version</span>
              <span className="text-sm text-gray-500">1.0.0</span>
            </div>
            <div className="flex items-center justify-between p-3">
              <span className="text-gray-700">Last Updated</span>
              <span className="text-sm text-gray-500">March 10, 2026</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
            <button className="w-full text-left p-3 text-purple-500 hover:bg-white/50 rounded-xl transition-colors">
              Privacy Policy
            </button>
            <button className="w-full text-left p-3 text-purple-500 hover:bg-white/50 rounded-xl transition-colors">
              Terms of Service
            </button>
            <button className="w-full text-left p-3 text-purple-500 hover:bg-white/50 rounded-xl transition-colors">
              Help & Support
            </button>
          </div>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-red-50 border border-red-200 rounded-3xl p-6 shadow-xl"
        >
          <h2 className="text-xl text-red-700 mb-4">Danger Zone</h2>
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleClearHistory}
              className="w-full px-6 py-3 bg-white border border-red-300 text-red-600 rounded-2xl text-left hover:bg-red-50 transition-colors"
            >
              Clear All History
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleUnlinkWatch}
              className="w-full px-6 py-3 bg-white border border-red-300 text-red-600 rounded-2xl text-left hover:bg-red-50 transition-colors"
            >
              Unlink Child's Watch
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogout}
              className="w-full px-6 py-3 bg-red-500 text-white rounded-2xl text-left hover:bg-red-600 transition-colors"
            >
              Logout from All Devices
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}