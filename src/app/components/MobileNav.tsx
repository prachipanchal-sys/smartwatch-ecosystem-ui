import { motion } from 'motion/react';
import { useNavigate, useLocation } from 'react-router';
import { Home, MapPin, Bell, Settings } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function MobileNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { alerts } = useApp();

  const unreadAlerts = alerts.filter(a => !a.read).length;

  const navItems = [
    {
      path: '/dashboard',
      icon: Home,
      label: 'Home',
      gradient: 'from-violet-500 to-purple-500',
    },
    {
      path: '/map',
      icon: MapPin,
      label: 'Location',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      path: '/alerts',
      icon: Bell,
      label: 'Alerts',
      gradient: 'from-orange-500 to-amber-500',
      badge: unreadAlerts,
    },
    {
      path: '/settings',
      icon: Settings,
      label: 'Settings',
      gradient: 'from-gray-500 to-slate-500',
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Spacer for fixed nav */}
      <div className="h-20 md:hidden" />
      
      {/* Mobile Bottom Navigation */}
      <motion.nav
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 30 }}
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-2xl"
      >
        <div className="flex items-center justify-around px-4 py-3 max-w-lg mx-auto">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <motion.button
                key={item.path}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(item.path)}
                className="relative flex flex-col items-center gap-1 flex-1"
              >
                {/* Active indicator */}
                {active && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r ${item.gradient} rounded-full`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Icon with gradient background when active */}
                <div className={`relative p-2 rounded-2xl transition-all ${
                  active 
                    ? `bg-gradient-to-r ${item.gradient}` 
                    : 'bg-transparent'
                }`}>
                  <item.icon 
                    className={`w-6 h-6 transition-colors ${
                      active ? 'text-white' : 'text-gray-600'
                    }`} 
                  />
                  
                  {/* Badge */}
                  {item.badge && item.badge > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                    >
                      <span className="text-white text-xs font-bold">
                        {item.badge > 9 ? '9+' : item.badge}
                      </span>
                    </motion.div>
                  )}
                </div>

                {/* Label */}
                <span className={`text-xs font-semibold transition-colors ${
                  active 
                    ? 'bg-gradient-to-r ' + item.gradient + ' bg-clip-text text-transparent'
                    : 'text-gray-600'
                }`}>
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Safe area for devices with notch */}
        <div className="h-safe-area-inset-bottom bg-white" />
      </motion.nav>
    </>
  );
}
