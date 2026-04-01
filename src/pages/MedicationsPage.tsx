import { useCareGuard } from "@/context/CareGuardContext";
import { DashboardNav } from "@/pages/PatientDashboard";
import { Pill, Check, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MedicationsPage() {
  const { patient, markMedicationTaken } = useCareGuard();
  if (!patient) return null;

  const totalDoses = patient.medications.reduce((s, m) => s + m.takenToday.length, 0);
  const takenDoses = patient.medications.reduce((s, m) => s + m.takenToday.filter(Boolean).length, 0);
  const adherence = totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 100;

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav role="patient" />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">Medication Schedule</h1>
            <p className="text-muted-foreground text-elderly">Track and manage daily medications</p>
          </div>
          <div className="text-center p-4 rounded-2xl bg-card shadow-card border border-border">
            <p className="text-sm text-muted-foreground">Adherence</p>
            <p className={`text-3xl font-extrabold ${adherence >= 80 ? "text-success" : adherence >= 50 ? "text-warning" : "text-destructive"}`}>{adherence}%</p>
          </div>
        </div>

        <div className="space-y-4">
          {patient.medications.map(med => (
            <div key={med.id} className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  {med.shape && med.color ? (
                    <div className="w-16 h-16 rounded-2xl bg-muted/30 border border-border flex items-center justify-center shadow-inner">
                      <div className={`
                        shadow-sm border-2 shadow-black/20
                        ${med.shape === "round" ? "w-8 h-8 rounded-full" : ""}
                        ${med.shape === "oval" ? "w-10 h-6 rounded-[50%]" : ""}
                        ${med.shape === "capsule" ? "w-10 h-5 rounded-full relative after:absolute after:top-0 after:bottom-0 after:left-1/2 after:w-[2px] after:bg-black/10" : ""}
                        ${med.shape === "square" ? "w-8 h-8 rounded-lg" : ""}
                        ${med.color}
                      `} />
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Pill className="w-8 h-8 text-primary" />
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{med.name}</h3>
                    <p className="text-muted-foreground">{med.dosage} • {med.duration}</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-3">
                {med.times.map((time, i) => (
                  <div key={i} className={`flex items-center justify-between p-4 rounded-xl border-2 ${
                    med.takenToday[i] ? "border-success/30 bg-success/5" : "border-border bg-muted/50"
                  }`}>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-muted-foreground" />
                      <span className="text-lg font-semibold text-foreground">{time}</span>
                    </div>
                    {med.takenToday[i] ? (
                      <div className="flex items-center gap-2 text-success font-semibold">
                        <Check className="w-5 h-5" /> Taken
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <Button className="gradient-primary border-0 text-primary-foreground px-6 py-2 text-base rounded-xl"
                          onClick={() => markMedicationTaken(med.id, i)}>
                          <Check className="w-4 h-4 mr-1" /> Mark Taken
                        </Button>
                        <Button variant="outline" className="px-4 py-2 text-base rounded-xl text-destructive border-destructive/30">
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
