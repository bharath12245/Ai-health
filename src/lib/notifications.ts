// Notification and sound utilities for CareGuard AI

const audioContext = typeof window !== "undefined" ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

function playTone(frequency: number, duration: number, type: OscillatorType = "sine", volume = 0.3) {
  if (!audioContext) return;
  // Resume context if suspended (browser autoplay policy)
  if (audioContext.state === "suspended") audioContext.resume();
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

export function playMedicationReminder() {
  if (!audioContext) return;
  // Pleasant two-tone chime
  playTone(523, 0.3, "sine", 0.25); // C5
  setTimeout(() => playTone(659, 0.3, "sine", 0.25), 200); // E5
  setTimeout(() => playTone(784, 0.5, "sine", 0.2), 400); // G5
}

export function playEmergencyAlert() {
  if (!audioContext) return;
  // Urgent alternating alarm
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      playTone(880, 0.15, "square", 0.2);
      setTimeout(() => playTone(660, 0.15, "square", 0.2), 150);
    }, i * 400);
  }
}

export function playSuccessSound() {
  if (!audioContext) return;
  playTone(523, 0.15, "sine", 0.15);
  setTimeout(() => playTone(659, 0.15, "sine", 0.15), 100);
  setTimeout(() => playTone(784, 0.25, "sine", 0.15), 200);
}

// Browser Notification API
let notificationPermission: NotificationPermission = "default";

export async function requestNotificationPermission(): Promise<boolean> {
  if (!("Notification" in window)) return false;
  
  if (Notification.permission === "granted") {
    notificationPermission = "granted";
    return true;
  }
  
  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission();
    notificationPermission = permission;
    return permission === "granted";
  }
  
  return false;
}

export function sendBrowserNotification(title: string, body: string, options?: { tag?: string; requireInteraction?: boolean; icon?: string }) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  
  try {
    const notification = new Notification(title, {
      body,
      icon: "/careguard-icon.svg",
      badge: "/careguard-icon.svg",
      tag: options?.tag || "careguard",
      requireInteraction: options?.requireInteraction || false,
      silent: true, // We play our own sounds
    });
    
    notification.onclick = () => {
      window.focus();
      notification.close();
    };
    
    // Auto-close after 10 seconds
    setTimeout(() => notification.close(), 10000);
  } catch {
    // Fallback silently if notifications fail
  }
}

export function sendMedicationNotification(medicineName: string, dosage: string) {
  playMedicationReminder();
  sendBrowserNotification(
    "💊 Medication Reminder",
    `Time to take ${medicineName} (${dosage})`,
    { tag: `med-${medicineName}`, requireInteraction: true }
  );
}

export function sendEmergencyNotification(message: string, severity: string) {
  playEmergencyAlert();
  sendBrowserNotification(
    `🚨 ${severity === "critical" ? "CRITICAL" : "Emergency"} Alert`,
    message,
    { tag: `emergency-${Date.now()}`, requireInteraction: true }
  );
}
