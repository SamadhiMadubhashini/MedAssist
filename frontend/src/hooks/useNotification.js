import { useEffect, useRef } from 'react';

/**
 * Enhanced Alarm Hook
 * Monitors reminders and triggers an alarm when the current time matches.
 */
export const useNotification = (reminders, onTrigger) => {
  // Use a ref to keep a consistent audio object
  const alarmSound = useRef(new Audio("https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"));

  // Log whenever reminders list updates
  useEffect(() => {
    console.log("Reminders sync at:", new Date().toLocaleTimeString());
    console.log("Reminders in memory:", reminders);
  }, [reminders]);

  useEffect(() => {
    alarmSound.current.loop = true;

    const checkReminders = () => {
      if (!Array.isArray(reminders) || reminders.length === 0) return;

      const now = new Date();
      // Generates "HH:mm" format (e.g., 08:05 or 21:45)
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

      reminders.forEach(med => {
        // Validation: Ensure med.times exists and is an array
        if (med.times && Array.isArray(med.times)) {
          if (med.times.includes(currentTime)) {
            console.log(`ALARM: Time matched for ${med.name} at ${currentTime}`);
            onTrigger(med, alarmSound.current);
          }
        }
      });
    };

    // Check every 10 seconds to ensure the specific minute is never missed
    const interval = setInterval(checkReminders, 10000); 

    return () => clearInterval(interval);
  }, [reminders, onTrigger]);
};