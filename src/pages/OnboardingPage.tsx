import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, ArrowRight, ArrowLeft, Check, User, Phone, Heart, Pill, Activity as ActivityIcon, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCareGuard } from "@/context/CareGuardContext";
import { type Patient } from "@/lib/careguard-data";

const steps = ["Basic Info", "Emergency", "Health", "Medications", "Activity", "Permissions"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const { completeOnboarding } = useCareGuard();

  const [form, setForm] = useState({
    name: "", age: "", gender: "Female", phone: "", address: "",
    ec1Name: "", ec1Rel: "Daughter", ec1Phone: "",
    ec2Name: "", ec2Rel: "Physician", ec2Phone: "",
    diseases: [] as string[],
    allergies: "",
    doctorName: "", doctorPhone: "",
    meds: [{ name: "", dosage: "", times: ["08:00"], duration: "Ongoing" }],
    sleepTime: "22:00", wakeTime: "06:30", activityLevel: "moderate" as "low" | "moderate" | "active",
    locationAccess: true, motionSensors: true, notifications: true,
  });

  const update = (key: string, value: any) => setForm(prev => ({ ...prev, [key]: value }));

  const toggleDisease = (d: string) => {
    setForm(prev => ({
      ...prev,
      diseases: prev.diseases.includes(d) ? prev.diseases.filter(x => x !== d) : [...prev.diseases, d],
    }));
  };

  const handleComplete = () => {
    const patient: Patient = {
      id: "patient-" + Date.now(),
      name: form.name || "New Patient",
      age: parseInt(form.age) || 70,
      gender: form.gender,
      phone: form.phone,
      address: form.address,
      emergencyContacts: [
        { name: form.ec1Name || "Emergency Contact", relationship: form.ec1Rel, phone: form.ec1Phone },
        ...(form.ec2Name ? [{ name: form.ec2Name, relationship: form.ec2Rel, phone: form.ec2Phone }] : []),
      ],
      healthProfile: {
        diseases: form.diseases,
        allergies: form.allergies.split(",").map(s => s.trim()).filter(Boolean),
        currentMedications: form.meds.map(m => m.name).filter(Boolean),
        doctorName: form.doctorName,
        doctorPhone: form.doctorPhone,
      },
      medications: form.meds.filter(m => m.name).map((m, i) => ({
        id: `med-${i}`,
        name: m.name,
        dosage: m.dosage,
        times: m.times,
        duration: m.duration,
        takenToday: m.times.map(() => false),
      })),
      activityPreferences: {
        sleepTime: form.sleepTime,
        wakeTime: form.wakeTime,
        activityLevel: form.activityLevel,
      },
      createdAt: new Date().toISOString(),
    };
    completeOnboarding(patient);
    navigate("/dashboard");
  };

  const diseases = ["Type 2 Diabetes", "Hypertension", "Heart Disease", "Arthritis", "Asthma", "Osteoporosis", "Dementia", "COPD"];

  const stepIcons = [User, Phone, Heart, Pill, ActivityIcon, Bell];

  return (
    <div className="min-h-screen gradient-hero py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-3">
            <Shield className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-extrabold text-foreground">Patient Onboarding</h1>
          <p className="text-muted-foreground text-elderly">Step {step + 1} of {steps.length}: {steps[step]}</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((_, i) => {
            const Icon = stepIcons[i];
            return (
              <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                i < step ? "gradient-primary text-primary-foreground" : i === step ? "border-2 border-primary text-primary bg-primary/10" : "border-2 border-border text-muted-foreground"
              }`}>
                {i < step ? <Check className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
            );
          })}
        </div>

        <div className="bg-card rounded-2xl shadow-elevated p-8 border border-border">
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <Label className="text-base font-semibold">Full Name</Label>
                <Input value={form.name} onChange={e => update("name", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" placeholder="e.g. Margaret Johnson" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-base font-semibold">Age</Label>
                  <Input type="number" value={form.age} onChange={e => update("age", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" placeholder="74" />
                </div>
                <div>
                  <Label className="text-base font-semibold">Gender</Label>
                  <select value={form.gender} onChange={e => update("gender", e.target.value)} className="mt-1 h-14 w-full text-lg rounded-xl border border-input bg-background px-3">
                    <option>Female</option><option>Male</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div>
                <Label className="text-base font-semibold">Phone Number</Label>
                <Input value={form.phone} onChange={e => update("phone", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" placeholder="+1 (555) 123-4567" />
              </div>
              <div>
                <Label className="text-base font-semibold">Address</Label>
                <Input value={form.address} onChange={e => update("address", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" placeholder="42 Oak Lane, Springfield" />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-muted border border-border space-y-4">
                <h3 className="font-bold text-lg text-foreground">Primary Emergency Contact</h3>
                <Input value={form.ec1Name} onChange={e => update("ec1Name", e.target.value)} className="h-14 text-lg rounded-xl" placeholder="Contact name" />
                <Input value={form.ec1Rel} onChange={e => update("ec1Rel", e.target.value)} className="h-14 text-lg rounded-xl" placeholder="Relationship" />
                <Input value={form.ec1Phone} onChange={e => update("ec1Phone", e.target.value)} className="h-14 text-lg rounded-xl" placeholder="Phone number" />
              </div>
              <div className="p-5 rounded-xl bg-muted border border-border space-y-4">
                <h3 className="font-bold text-lg text-foreground">Secondary Contact (Optional)</h3>
                <Input value={form.ec2Name} onChange={e => update("ec2Name", e.target.value)} className="h-14 text-lg rounded-xl" placeholder="Contact name" />
                <Input value={form.ec2Phone} onChange={e => update("ec2Phone", e.target.value)} className="h-14 text-lg rounded-xl" placeholder="Phone number" />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <Label className="text-base font-semibold mb-3 block">Existing Conditions</Label>
                <div className="grid grid-cols-2 gap-3">
                  {diseases.map(d => (
                    <button key={d} type="button" onClick={() => toggleDisease(d)}
                      className={`p-3 rounded-xl border-2 text-left text-base font-medium transition-all ${
                        form.diseases.includes(d) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"
                      }`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-base font-semibold">Allergies</Label>
                <Input value={form.allergies} onChange={e => update("allergies", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" placeholder="e.g. Penicillin, Shellfish" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-base font-semibold">Doctor Name</Label>
                  <Input value={form.doctorName} onChange={e => update("doctorName", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" placeholder="Dr. Smith" />
                </div>
                <div>
                  <Label className="text-base font-semibold">Doctor Phone</Label>
                  <Input value={form.doctorPhone} onChange={e => update("doctorPhone", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" placeholder="+1 (555) ..." />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              {form.meds.map((med, i) => (
                <div key={i} className="p-5 rounded-xl bg-muted border border-border space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg text-foreground">Medication {i + 1}</h3>
                    {form.meds.length > 1 && (
                      <button type="button" onClick={() => setForm(prev => ({ ...prev, meds: prev.meds.filter((_, j) => j !== i) }))}
                        className="text-destructive text-sm font-medium">Remove</button>
                    )}
                  </div>
                  <Input value={med.name} onChange={e => { const meds = [...form.meds]; meds[i] = { ...meds[i], name: e.target.value }; update("meds", meds); }}
                    className="h-14 text-lg rounded-xl" placeholder="Medicine name" />
                  <div className="grid grid-cols-2 gap-3">
                    <Input value={med.dosage} onChange={e => { const meds = [...form.meds]; meds[i] = { ...meds[i], dosage: e.target.value }; update("meds", meds); }}
                      className="h-14 text-lg rounded-xl" placeholder="Dosage (e.g. 500mg)" />
                    <Input type="time" value={med.times[0]} onChange={e => { const meds = [...form.meds]; meds[i] = { ...meds[i], times: [e.target.value] }; update("meds", meds); }}
                      className="h-14 text-lg rounded-xl" />
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full h-14 text-lg rounded-xl border-dashed border-2"
                onClick={() => setForm(prev => ({ ...prev, meds: [...prev.meds, { name: "", dosage: "", times: ["08:00"], duration: "Ongoing" }] }))}>
                + Add Another Medication
              </Button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-base font-semibold">Bedtime</Label>
                  <Input type="time" value={form.sleepTime} onChange={e => update("sleepTime", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" />
                </div>
                <div>
                  <Label className="text-base font-semibold">Wake-up Time</Label>
                  <Input type="time" value={form.wakeTime} onChange={e => update("wakeTime", e.target.value)} className="mt-1 h-14 text-lg rounded-xl" />
                </div>
              </div>
              <div>
                <Label className="text-base font-semibold mb-3 block">Daily Activity Level</Label>
                <div className="grid grid-cols-3 gap-3">
                  {(["low", "moderate", "active"] as const).map(level => (
                    <button key={level} type="button" onClick={() => update("activityLevel", level)}
                      className={`p-4 rounded-xl border-2 text-center text-lg font-semibold capitalize transition-all ${
                        form.activityLevel === level ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/30"
                      }`}>
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              {[
                { key: "locationAccess", label: "Location Access", desc: "Share location for emergency services" },
                { key: "motionSensors", label: "Motion Sensors", desc: "Enable fall detection and activity tracking" },
                { key: "notifications", label: "Notifications", desc: "Receive medication and health reminders" },
              ].map(perm => (
                <div key={perm.key} className="flex items-center justify-between p-5 rounded-xl bg-muted border border-border">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{perm.label}</h3>
                    <p className="text-muted-foreground">{perm.desc}</p>
                  </div>
                  <button type="button"
                    onClick={() => update(perm.key, !(form as any)[perm.key])}
                    className={`w-14 h-8 rounded-full transition-all ${(form as any)[perm.key] ? "bg-primary" : "bg-border"}`}>
                    <div className={`w-6 h-6 rounded-full bg-card shadow transition-transform ${(form as any)[perm.key] ? "translate-x-7" : "translate-x-1"}`} />
                  </button>
                </div>
              ))}
              <div className="mt-4 p-4 rounded-xl bg-success/10 border border-success/30 text-center">
                <p className="text-success font-semibold text-lg">✓ All set! Click Complete to start monitoring.</p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button variant="outline" className="btn-elderly" disabled={step === 0}
              onClick={() => setStep(s => s - 1)}>
              <ArrowLeft className="w-5 h-5 mr-2" /> Back
            </Button>
            {step < steps.length - 1 ? (
              <Button className="btn-elderly gradient-primary border-0 text-primary-foreground" onClick={() => setStep(s => s + 1)}>
                Next <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <Button className="btn-elderly gradient-primary border-0 text-primary-foreground" onClick={handleComplete}>
                Complete Setup <Check className="w-5 h-5 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
