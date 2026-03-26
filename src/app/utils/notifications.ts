// Notification sounds using Web Audio API
export const playAlertSound = (type: 'critical' | 'high' | 'medium' | 'low') => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  // Different sounds for different priorities
  switch (type) {
    case 'critical': // SOS, Band Removed
      // Urgent siren-like sound
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
      oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.6);
      
      // Play multiple times for urgency
      setTimeout(() => playAlertSound(type), 700);
      setTimeout(() => playAlertSound(type), 1400);
      break;

    case 'high': // Late, Low Battery
      oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(300, audioContext.currentTime + 0.15);
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.3);
      break;

    case 'medium': // Reminder, Safe Zone
      oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.2);
      break;

    case 'low':
      oscillator.frequency.setValueAtTime(330, audioContext.currentTime);
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.15);
      break;
  }
};

// Request notification permission
export const requestNotificationPermission = async () => {
  if ('Notification' in window && Notification.permission === 'default') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return Notification.permission === 'granted';
};

// Show browser notification
export const showBrowserNotification = (
  title: string,
  message: string,
  priority: 'low' | 'medium' | 'high' | 'critical',
  soundEnabled: boolean = true
) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    const notification = new Notification(title, {
      body: message,
      icon: '/favicon.ico',
      badge: '/favicon.ico',
      tag: `kidwatch-${Date.now()}`,
      requireInteraction: priority === 'critical',
      silent: !soundEnabled,
    });

    // Play sound if enabled
    if (soundEnabled) {
      playAlertSound(priority);
    }

    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    // Auto-close after delay (except critical)
    if (priority !== 'critical') {
      setTimeout(() => notification.close(), 5000);
    }
  }
};
