import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  Patient, VitalSign, EmergencyAlert, HealthInsight,
  defaultPatients, getStoredPatients, storePatients,
  generateHealthInsight, isOnboarded
} from "@/lib/careguard-data";
import {
  requestNotificationPermission,
  sendMedicationNotification,
  playSuccessSound,
} from "@/lib/notifications";

interface CareGuardContextType {
  patients: Patient[];
  patient: Patient | null; // Current active patient
  activePatientId: string | null;
  vitals: VitalSign[];
  alerts: EmergencyAlert[];
  insight: HealthInsight | null;
  isLoggedIn: boolean;
  userRole: "patient" | "caregiver";
  setUserRole: (role: "patient" | "caregiver") => void;
  setActivePatientId: (id: string) => void;
  login: (role?: "patient" | "caregiver") => void;
  logout: () => void;
  addManualVital: (vital: Partial<VitalSign>) => void;
  markMedicationTaken: (medId: string, timeIndex: number) => void;
  acknowledgeAlert: (alertId: string) => void;
  completeOnboarding?: (p: Patient) => void;
  hasOnboarded: boolean;
  notificationsEnabled: boolean;
  enableNotifications: () => Promise<void>;
}

const CareGuardContext = createContext<CareGuardContextType | null>(null);

export function useCareGuard() {
  const ctx = useContext(CareGuardContext);
  if (!ctx) throw new Error("useCareGuard must be used within CareGuardProvider");
  return ctx;
}

export function CareGuardProvider({ children }: { children: React.ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(() => getStoredPatients() || defaultPatients);
  const [activePatientId, setActivePatientId] = useState<string | null>(() => {
    const stored = getStoredPatients();
    return stored && stored.length > 0 ? stored[0].id : defaultPatients[0].id;
  });
  const [insight, setInsight] = useState<HealthInsight | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => isOnboarded() || true); // Default to true for demo UX so reload never blanks
  const [userRole, setUserRole] = useState<"patient" | "caregiver">("patient");
  const [hasOnboarded, setHasOnboarded] = useState(isOnboarded());
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted"
  );

  const patient = patients.find(p => p.id === activePatientId) || null;
  const vitals = patient?.vitals || [];
  const alerts = patient?.alerts || [];

  // Whenever the active patient's vitals or medications change, update insight
  useEffect(() => {
    if (patient) {
      setInsight(generateHealthInsight(patient));
    } else {
      setInsight(null);
    }
  }, [patient]);

  const enableNotifications = useCallback(async () => {
    const granted = await requestNotificationPermission();
    setNotificationsEnabled(granted);
  }, []);

  const login = useCallback((role: "patient" | "caregiver" = "patient") => {
    setUserRole(role);
    const stored = getStoredPatients();
    if (stored && stored.length > 0) {
      setPatients(stored);
      setActivePatientId(stored[0].id);
    } else {
      setPatients(defaultPatients);
      storePatients(defaultPatients);
      setActivePatientId(defaultPatients[0].id);
      setHasOnboarded(true);
    }
    setIsLoggedIn(true);
    requestNotificationPermission().then(granted => setNotificationsEnabled(granted));
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setActivePatientId(null);
    setInsight(null);
  }, []);

  const addManualVital = useCallback((vitalInput: Partial<VitalSign>) => {
    if (!activePatientId) return;
    const newVital: VitalSign = {
      timestamp: Date.now(),
      heartRate: vitalInput.heartRate || 72,
      activity: vitalInput.activity !== undefined ? vitalInput.activity : 50,
      sleepHours: vitalInput.sleepHours || 8,
      steps: vitalInput.steps || 2000,
    };

    setPatients(prev => {
      const updated = prev.map(p => {
        if (p.id === activePatientId) {
          return { ...p, vitals: [...p.vitals, newVital] }; // add to existing
        }
        return p;
      });
      storePatients(updated);
      return updated;
    });
    playSuccessSound();
  }, [activePatientId]);

  const markMedicationTaken = useCallback((medId: string, timeIndex: number) => {
    if (!activePatientId) return;
    playSuccessSound();
    setPatients(prev => {
      const updated = prev.map(p => {
        if (p.id === activePatientId) {
          return {
            ...p,
            medications: p.medications.map(m =>
              m.id === medId ? { ...m, takenToday: m.takenToday.map((v, i) => i === timeIndex ? true : v) } : m
            ),
          };
        }
        return p;
      });
      storePatients(updated);
      return updated;
    });
  }, [activePatientId]);

  const acknowledgeAlert = useCallback((alertId: string) => {
    if (!activePatientId) return;
    playSuccessSound();
    setPatients(prev => {
      const updated = prev.map(p => {
        if (p.id === activePatientId) {
          return {
            ...p,
            alerts: p.alerts.map(a => a.id === alertId ? { ...a, acknowledged: true } : a)
          };
        }
        return p;
      });
      storePatients(updated);
      return updated;
    });
  }, [activePatientId]);

  // Medication reminder check
  useEffect(() => {
    if (!isLoggedIn || !patient) return;
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

      patient.medications.forEach(med => {
        med.times.forEach((time, i) => {
          if (time === currentTime && !med.takenToday[i]) {
            sendMedicationNotification(med.name, med.dosage);
          }
        });
      });
    }, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [isLoggedIn, patient]);

  // Provide completeOnboarding fallback to avoid breaking pages
  const completeOnboarding = useCallback((p: Patient) => {
    setPatients(prev => {
       const next = [...prev, p];
       storePatients(next);
       return next;
    });
    setActivePatientId(p.id);
    setHasOnboarded(true);
    setIsLoggedIn(true);
  }, []);

  return (
    <CareGuardContext.Provider value={{
      patients, patient, activePatientId, vitals, alerts, insight, isLoggedIn, userRole, setUserRole,
      setActivePatientId, login, logout, addManualVital, markMedicationTaken, acknowledgeAlert,
      completeOnboarding, hasOnboarded, notificationsEnabled, enableNotifications,
    }}>
      {children}
    </CareGuardContext.Provider>
  );
}
