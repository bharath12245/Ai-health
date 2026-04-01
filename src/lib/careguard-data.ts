// CareGuard AI - Data types and mock data store

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  address: string;
  emergencyContacts: EmergencyContact[];
  healthProfile: HealthProfile;
  medications: Medication[];
  activityPreferences: ActivityPreferences;
  createdAt: string;
  vitals: VitalSign[];
  alerts: EmergencyAlert[];
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface HealthProfile {
  diseases: string[];
  allergies: string[];
  currentMedications: string[];
  doctorName: string;
  doctorPhone: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  times: string[];
  duration: string;
  takenToday: boolean[];
  color?: string;
  shape?: "round" | "oval" | "capsule" | "square";
}

export interface ActivityPreferences {
  sleepTime: string;
  wakeTime: string;
  activityLevel: "low" | "moderate" | "active";
}

export interface VitalSign {
  timestamp: number;
  heartRate: number;
  activity: number;
  sleepHours: number;
  steps: number;
}

export interface EmergencyAlert {
  id: string;
  type: "fall" | "inactivity" | "missed_medication" | "abnormal_vitals";
  severity: "low" | "medium" | "high" | "critical";
  message: string;
  timestamp: number;
  acknowledged: boolean;
  patientId: string;
}

export interface HealthInsight {
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  medicationAdherence: number;
  activityScore: number;
  sleepQuality: number;
  recommendations: string[];
}

// Generate simulated vital signs (kept for seeding initial data)
export function generateVitalSign(): VitalSign {
  return {
    timestamp: Date.now(),
    heartRate: Math.floor(65 + Math.random() * 25),
    activity: Math.floor(Math.random() * 100),
    sleepHours: +(6 + Math.random() * 3).toFixed(1),
    steps: Math.floor(1000 + Math.random() * 5000),
  };
}

// Default patients for demo
export const defaultPatients: Patient[] = [
  {
    id: "patient-1",
    name: "Margaret Johnson",
    age: 74,
    gender: "Female",
    phone: "+1 (555) 123-4567",
    address: "42 Oak Lane, Springfield",
    emergencyContacts: [
      { name: "Sarah Johnson", relationship: "Daughter", phone: "+1 (555) 987-6543" },
      { name: "Dr. Robert Chen", relationship: "Physician", phone: "+1 (555) 456-7890" },
    ],
    healthProfile: {
      diseases: ["Type 2 Diabetes", "Hypertension", "Mild Arthritis"],
      allergies: ["Penicillin", "Shellfish"],
      currentMedications: ["Metformin", "Lisinopril", "Ibuprofen"],
      doctorName: "Dr. Robert Chen",
      doctorPhone: "+1 (555) 456-7890",
    },
    medications: [
      { id: "med-1", name: "Metformin", dosage: "500mg", times: ["08:00", "20:00"], duration: "Ongoing", takenToday: [true, false], color: "bg-white border-gray-200", shape: "oval" },
      { id: "med-2", name: "Lisinopril", dosage: "10mg", times: ["09:00"], duration: "Ongoing", takenToday: [true], color: "bg-pink-200 border-pink-300", shape: "round" },
      { id: "med-3", name: "Ibuprofen", dosage: "200mg", times: ["08:00", "14:00", "20:00"], duration: "As needed", takenToday: [true, false, false], color: "bg-orange-400 border-orange-500", shape: "round" },
      { id: "med-4", name: "Vitamin D3", dosage: "1000 IU", times: ["08:00"], duration: "Ongoing", takenToday: [true], color: "bg-yellow-200 border-yellow-400", shape: "capsule" },
    ],
    activityPreferences: {
      sleepTime: "22:00",
      wakeTime: "06:30",
      activityLevel: "moderate",
    },
    createdAt: new Date().toISOString(),
    vitals: [generateVitalSign()],
    alerts: [],
  },
  {
    id: "patient-2",
    name: "Thomas Wright",
    age: 81,
    gender: "Male",
    phone: "+1 (555) 234-5678",
    address: "15 Pine Street, Springfield",
    emergencyContacts: [
      { name: "Michael Wright", relationship: "Son", phone: "+1 (555) 876-5432" },
    ],
    healthProfile: {
      diseases: ["Coronary Artery Disease"],
      allergies: ["Sulfa drugs"],
      currentMedications: ["Atorvastatin"],
      doctorName: "Dr. Emily Stone",
      doctorPhone: "+1 (555) 345-6789",
    },
    medications: [
      { id: "med-5", name: "Atorvastatin", dosage: "20mg", times: ["20:00"], duration: "Ongoing", takenToday: [false], color: "bg-white border-gray-200", shape: "oval" },
    ],
    activityPreferences: {
      sleepTime: "21:30",
      wakeTime: "07:00",
      activityLevel: "low",
    },
    createdAt: new Date().toISOString(),
    vitals: [generateVitalSign()],
    alerts: [],
  }
];

// Generate health insight from vitals and medications
export function generateHealthInsight(patient: Patient): HealthInsight {
  const vitals = patient.vitals;
  const totalMeds = patient.medications.reduce((sum, m) => sum + m.times.length, 0);
  const takenMeds = patient.medications.reduce((sum, m) => sum + m.takenToday.filter(Boolean).length, 0);
  const adherence = totalMeds > 0 ? Math.round((takenMeds / totalMeds) * 100) : 100;

  const avgHR = vitals.length > 0 ? vitals.reduce((s, v) => s + v.heartRate, 0) / vitals.length : 72;
  const avgActivity = vitals.length > 0 ? vitals.reduce((s, v) => s + v.activity, 0) / vitals.length : 50;
  const avgSleep = vitals.length > 0 ? vitals.reduce((s, v) => s + v.sleepHours, 0) / vitals.length : 7;

  let riskScore = 0;
  if (adherence < 70) riskScore += 30;
  else if (adherence < 90) riskScore += 10;
  if (avgHR > 85 || avgHR < 55) riskScore += 25;
  if (avgActivity < 30) riskScore += 20;
  if (avgSleep < 5 || avgSleep > 10) riskScore += 15;

  riskScore = Math.min(100, Math.max(0, riskScore + Math.floor(Math.random() * 5))); // slight variation

  const riskLevel: "low" | "medium" | "high" = riskScore < 30 ? "low" : riskScore < 60 ? "medium" : "high";

  const recommendations: string[] = [];
  if (adherence < 90) recommendations.push("Take medications on schedule to improve adherence");
  if (avgActivity < 40) recommendations.push("Try a short 15-minute walk today to stay active");
  if (avgSleep < 6) recommendations.push("Aim for 7-8 hours of sleep tonight");
  if (avgHR > 85) recommendations.push("Heart rate elevated — rest and stay hydrated");
  if (recommendations.length === 0) recommendations.push("Great job! Keep up your healthy routine");

  return {
    riskScore,
    riskLevel,
    medicationAdherence: adherence,
    activityScore: Math.round(avgActivity),
    sleepQuality: Math.round(Math.min(100, (avgSleep / 8) * 100)),
    recommendations,
  };
}

// Smart greeting based on time of day
export function getGreeting(name: string): string {
  const hour = new Date().getHours();
  const firstName = name.split(" ")[0];
  if (hour < 12) return `Good morning, ${firstName}. Hope you're feeling well today! ☀️`;
  if (hour < 17) return `Good afternoon, ${firstName}. Here's your health summary. 🌤️`;
  if (hour < 21) return `Good evening, ${firstName}. Don't forget your evening medication. 🌙`;
  return `Good night, ${firstName}. Time to wind down and rest well. 🌟`;
}

// Store helpers
const STORE_KEY = "careguard_patients";
const ONBOARDED_KEY = "careguard_onboarded";

export function getStoredPatients(): Patient[] | null {
  const data = localStorage.getItem(STORE_KEY);
  return data ? JSON.parse(data) : null;
}

export function storePatients(patients: Patient[]): void {
  localStorage.setItem(STORE_KEY, JSON.stringify(patients));
  localStorage.setItem(ONBOARDED_KEY, "true");
}

export function isOnboarded(): boolean {
  return localStorage.getItem(ONBOARDED_KEY) === "true";
}

export function clearStore(): void {
  localStorage.removeItem(STORE_KEY);
  localStorage.removeItem(ONBOARDED_KEY);
}
