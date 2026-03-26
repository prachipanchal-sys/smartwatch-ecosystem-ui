import { Link } from 'react-router';
import { motion } from 'motion/react';
import { ChevronLeft, Clock, Users, Bell, Shield, Smartphone, Palette } from 'lucide-react';
import { Switch } from '../ui/switch';
import { Slider } from '../ui/slider';

export default function ParentSettings() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/parent">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur-lg rounded-full border border-white/30 shadow-lg">
              <ChevronLeft className="w-4 h-4" />
              <span className="text-sm">Dashboard</span>
            </motion.button>
          </Link>
          <h1 className="text-3xl bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Settings</h1>
        </div>

        {/* Screen Time Control */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3>Screen Time Control</h3>
              <p className="text-sm text-gray-600">Set daily usage limits</p>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Daily Limit</span>
                <span className="text-sm">2 hours</span>
              </div>
              <Slider defaultValue={[2]} max={6} step={0.5} />
            </div>
            <div className="flex items-center justify-between">
              <span>School Hours Mode</span>
              <Switch defaultChecked />
            </div>
            <div className="text-sm text-gray-600">
              School hours: 8:00 AM - 3:00 PM (Mon-Fri)
            </div>
          </div>
        </motion.div>

        {/* Contact Whitelist */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400 to-green-400 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3>Contact Whitelist</h3>
              <p className="text-sm text-gray-600">Manage allowed contacts</p>
            </div>
          </div>
          <div className="space-y-3">
            {['Mom', 'Dad', 'Grandma', 'Grandpa'].map((contact) => (
              <div key={contact} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white">
                    {contact[0]}
                  </div>
                  <span>{contact}</span>
                </div>
                <motion.button whileHover={{ scale: 1.1 }} className="text-red-400 text-sm">
                  Remove
                </motion.button>
              </div>
            ))}
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="w-full mt-4 py-3 bg-gradient-to-r from-teal-400 to-green-400 text-white rounded-2xl shadow-lg">
            Add Contact
          </motion.button>
        </motion.div>

        {/* Notification Settings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-400 to-red-400 flex items-center justify-center">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3>Notifications</h3>
              <p className="text-sm text-gray-600">Alert preferences</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: 'SOS Alerts', checked: true },
              { label: 'Safe Zone Entry/Exit', checked: true },
              { label: 'Low Battery', checked: true },
              { label: 'Daily Health Summary', checked: false },
            ].map((setting) => (
              <div key={setting.label} className="flex items-center justify-between">
                <span>{setting.label}</span>
                <Switch defaultChecked={setting.checked} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Privacy & Safety */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3>Privacy & Safety</h3>
              <p className="text-sm text-gray-600">Security settings</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Location Tracking', checked: true },
              { label: 'Fall Detection', checked: true },
              { label: 'Remote Camera', checked: false },
              { label: 'Microphone Access', checked: false },
            ].map((setting) => (
              <div key={setting.label} className="flex items-center justify-between">
                <span>{setting.label}</span>
                <Switch defaultChecked={setting.checked} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Watch Customization */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 border border-white/30 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3>Watch Customization</h3>
              <p className="text-sm text-gray-600">Appearance settings</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Allow Theme Changes</span>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span>Allow App Installation</span>
              <Switch />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
