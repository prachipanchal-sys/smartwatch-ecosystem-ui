import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { showBrowserNotification, requestNotificationPermission } from '../utils/notifications';

interface Child {
  id: string;
  name: string;
  age: number;
  photoUrl: string;
}

interface Location {
  lat: number;
  lng: number;
  timestamp: string;
}

interface Alert {
  id: string;
  type: 'reminder' | 'late' | 'sos' | 'tracking' | 'band_removed' | 'safe_zone' | 'low_battery' | 'speed_alert' | 'fall_detected';
  message: string;
  timestamp: string;
  read: boolean;
  location?: Location;
  priority: 'low' | 'medium' | 'high' | 'critical';
  soundEnabled?: boolean;
}

interface HistoryItem {
  id: string;
  type: 'location' | 'reminder' | 'late' | 'sos' | 'band_removed' | 'safe_zone' | 'low_battery';
  message: string;
  timestamp: string;
  location?: Location;
}

interface SafeZone {
  id: string;
  name: string;
  lat: number;
  lng: number;
  radius: number; // in meters
  emoji: string;
}

interface AppContextType {
  // Auth
  isAuthenticated: boolean;
  parentName: string;
  login: (email: string, password: string) => void;
  logout: () => void;
  
  // Child
  child: Child | null;
  addChild: (child: Child) => void;
  
  // Return Time
  returnTime: string;
  setReturnTime: (time: string) => void;
  gracePeriod: number; // in minutes
  setGracePeriod: (minutes: number) => void;
  
  // Location & Status
  currentLocation: Location | null;
  updateLocation: (location: Location) => void;
  status: 'On Time' | 'Reminder' | 'Late' | 'Tracking';
  battery: number;
  gpsSignal: 'Strong' | 'Medium' | 'Weak';
  lastSynced: string;
  
  // Safety Features
  bandRemoved: boolean;
  setBandRemoved: (removed: boolean) => void;
  safeZones: SafeZone[];
  addSafeZone: (zone: Omit<SafeZone, 'id'>) => void;
  removeSafeZone: (id: string) => void;
  soundAlertsEnabled: boolean;
  setSoundAlertsEnabled: (enabled: boolean) => void;
  
  // Alerts
  alerts: Alert[];
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'read'>) => void;
  markAlertAsRead: (id: string) => void;
  clearAllAlerts: () => void;
  
  // SOS
  sosActive: boolean;
  triggerSOS: (location: Location) => void;
  clearSOS: () => void;
  
  // History
  history: HistoryItem[];
  addHistoryItem: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
  
  // Settings
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [parentName, setParentName] = useState('');
  const [child, setChild] = useState<Child | null>(null);
  const [returnTime, setReturnTimeState] = useState('15:30');
  const [gracePeriod, setGracePeriodState] = useState(15);
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [status, setStatus] = useState<'On Time' | 'Reminder' | 'Late' | 'Tracking'>('On Time');
  const [battery, setBattery] = useState(85);
  const [gpsSignal] = useState<'Strong' | 'Medium' | 'Weak'>('Strong');
  const [lastSynced, setLastSynced] = useState(new Date().toISOString());
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [sosActive, setSosActive] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [bandRemoved, setBandRemoved] = useState(false);
  const [safeZones, setSafeZones] = useState<SafeZone[]>([]);
  const [soundAlertsEnabled, setSoundAlertsEnabled] = useState(true);

  // Simulate location updates and status changes
  useEffect(() => {
    if (!isAuthenticated || !child) return;

    const interval = setInterval(() => {
      // Update location slightly
      setCurrentLocation(prev => ({
        lat: prev ? prev.lat + (Math.random() - 0.5) * 0.001 : 37.7749,
        lng: prev ? prev.lng + (Math.random() - 0.5) * 0.001 : -122.4194,
        timestamp: new Date().toISOString()
      }));

      // Update battery slowly
      const newBattery = Math.max(20, battery - Math.random() * 0.5);
      setBattery(newBattery);
      
      // Low battery alert (once when crossing 30%)
      if (newBattery < 30 && battery >= 30) {
        const lowBatteryAlert = {
          type: 'low_battery' as const,
          message: `⚠️ ${child.name}'s watch battery is low (${Math.round(newBattery)}%)`,
          priority: 'high' as const,
          location: currentLocation || undefined
        };
        addAlert(lowBatteryAlert);
        
        if (notificationsEnabled && soundAlertsEnabled) {
          showBrowserNotification(
            'Low Battery Alert',
            lowBatteryAlert.message,
            'high',
            true
          );
        }
      }

      // Update last synced
      setLastSynced(new Date().toISOString());

      // Check status based on current time and return time
      const now = new Date();
      const [hours, minutes] = returnTime.split(':').map(Number);
      const returnDateTime = new Date();
      returnDateTime.setHours(hours, minutes, 0, 0);

      const diffMinutes = (now.getTime() - returnDateTime.getTime()) / 1000 / 60;

      if (diffMinutes < -30) {
        setStatus('On Time');
      } else if (diffMinutes >= -30 && diffMinutes < 0) {
        setStatus('Reminder');
        if (diffMinutes >= -30 && diffMinutes < -29) {
          const reminderAlert = {
            type: 'reminder' as const,
            message: `Reminder: ${child.name} should start heading home soon!`,
            priority: 'medium' as const
          };
          addAlert(reminderAlert);
          
          if (notificationsEnabled && soundAlertsEnabled) {
            showBrowserNotification(
              'Return Time Reminder',
              reminderAlert.message,
              'medium',
              true
            );
          }
        }
      } else if (diffMinutes >= 0 && diffMinutes < gracePeriod) {
        setStatus('Late');
        if (diffMinutes >= 0 && diffMinutes < 1) {
          const lateAlert = {
            type: 'late' as const,
            message: `${child.name} is late! Return time was ${returnTime}.`,
            priority: 'high' as const
          };
          addAlert(lateAlert);
          
          if (notificationsEnabled && soundAlertsEnabled) {
            showBrowserNotification(
              '⚠️ Child is Late',
              lateAlert.message,
              'high',
              true
            );
          }
        }
      } else if (diffMinutes >= gracePeriod) {
        setStatus('Tracking');
        if (diffMinutes >= gracePeriod && diffMinutes < gracePeriod + 1) {
          const trackingAlert = {
            type: 'tracking' as const,
            message: `Tracking mode activated! ${child.name} is ${Math.floor(diffMinutes)} minutes late.`,
            priority: 'high' as const
          };
          addAlert(trackingAlert);
          
          if (notificationsEnabled && soundAlertsEnabled) {
            showBrowserNotification(
              '🚨 Tracking Mode Active',
              trackingAlert.message,
              'high',
              true
            );
          }
        }
      }
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, [isAuthenticated, child, returnTime, gracePeriod, battery, notificationsEnabled, soundAlertsEnabled]);

  const login = (email: string, password: string) => {
    // Simple mock authentication
    setIsAuthenticated(true);
    setParentName(email.split('@')[0]);
    
    // Request notification permission
    requestNotificationPermission();
    
    // Add mock child if not exists
    if (!child) {
      setChild({
        id: 'child-001',
        name: 'Emma',
        age: 8,
        photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop'
      });
    }

    // Initialize location
    setCurrentLocation({
      lat: 37.7749,
      lng: -122.4194,
      timestamp: new Date().toISOString()
    });
    
    // Initialize safe zones
    setSafeZones([
      {
        id: 'home',
        name: 'Home',
        lat: 37.7749,
        lng: -122.4194,
        radius: 100,
        emoji: '🏠'
      },
      {
        id: 'school',
        name: 'School',
        lat: 37.7750,
        lng: -122.4180,
        radius: 150,
        emoji: '🎒'
      }
    ]);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setParentName('');
    setChild(null);
    setAlerts([]);
    setHistory([]);
    setSosActive(false);
  };

  const addChild = (newChild: Child) => {
    setChild(newChild);
  };

  const setReturnTime = (time: string) => {
    setReturnTimeState(time);
    addHistoryItem({
      type: 'reminder',
      message: `Return time set to ${time}`
    });
  };

  const setGracePeriod = (minutes: number) => {
    setGracePeriodState(minutes);
  };

  const updateLocation = (location: Location) => {
    setCurrentLocation(location);
    setLastSynced(new Date().toISOString());
  };

  const addAlert = (alert: Omit<Alert, 'id' | 'timestamp' | 'read'>) => {
    const newAlert: Alert = {
      ...alert,
      id: `alert-${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false
    };
    setAlerts(prev => [newAlert, ...prev]);
    
    // Also add to history
    addHistoryItem({
      type: alert.type === 'reminder' ? 'reminder' : alert.type === 'late' ? 'late' : alert.type,
      message: alert.message,
      location: alert.location
    });
  };

  const markAlertAsRead = (id: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, read: true } : alert
    ));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
  };

  const triggerSOS = (location: Location) => {
    setSosActive(true);
    const sosAlert = {
      type: 'sos' as const,
      message: `🚨 SOS EMERGENCY! ${child?.name} needs help!`,
      location,
      priority: 'critical' as const
    };
    addAlert(sosAlert);
    addHistoryItem({
      type: 'sos',
      message: 'SOS button pressed',
      location
    });
    
    // Critical notification with sound
    if (notificationsEnabled) {
      showBrowserNotification(
        '🚨 SOS EMERGENCY ALERT!',
        sosAlert.message,
        'critical',
        soundAlertsEnabled
      );
    }
  };

  const clearSOS = () => {
    setSosActive(false);
  };

  const addHistoryItem = (item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: `history-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    setHistory(prev => [newItem, ...prev].slice(0, 100)); // Keep last 100 items
  };

  const addSafeZone = (zone: Omit<SafeZone, 'id'>) => {
    const newZone: SafeZone = {
      ...zone,
      id: `safezone-${Date.now()}`
    };
    setSafeZones(prev => [...prev, newZone]);
  };

  const removeSafeZone = (id: string) => {
    setSafeZones(prev => prev.filter(zone => zone.id !== id));
  };

  const value: AppContextType = {
    isAuthenticated,
    parentName,
    login,
    logout,
    child,
    addChild,
    returnTime,
    setReturnTime,
    gracePeriod,
    setGracePeriod,
    currentLocation,
    updateLocation,
    status,
    battery,
    gpsSignal,
    lastSynced,
    alerts,
    addAlert,
    markAlertAsRead,
    clearAllAlerts,
    sosActive,
    triggerSOS,
    clearSOS,
    history,
    addHistoryItem,
    notificationsEnabled,
    setNotificationsEnabled,
    bandRemoved,
    setBandRemoved,
    safeZones,
    addSafeZone,
    removeSafeZone,
    soundAlertsEnabled,
    setSoundAlertsEnabled
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}