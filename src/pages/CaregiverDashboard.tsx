import { useCareGuard } from "@/context/CareGuardContext";
import { DashboardNav } from "@/pages/PatientDashboard";
import { generateHealthInsight } from "@/lib/careguard-data";
import { useNavigate } from "react-router-dom";
import { User, Brain, AlertTriangle, ChevronRight, Plus } from "lucide-react";
import { toast } from "sonner";

export default function CaregiverDashboard() {
  const { patients, setActivePatientId } = useCareGuard();
  const navigate = useNavigate();

  const handleSelectPatient = (id: string) => {
    setActivePatientId(id);
    navigate("/health");
    toast.success("Patient context switched successfully", { description: "You are now viewing health data for this patient."});
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav role="caregiver" />
      <main className="container py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2">Patient Roster</h1>
            <p className="text-muted-foreground text-elderly">Select a patient to view detailed health data or log vitals.</p>
          </div>
          <button 
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-xl font-bold hover:bg-primary/90 transition-colors"
            onClick={() => toast.info("Coming soon", { description: "Add patient form will be fully implemented shortly."})}
          >
            <Plus className="w-5 h-5" /> Add Patient
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {patients.map(p => {
            const insight = generateHealthInsight(p);
            const unacknowledged = p.alerts.filter(a => !a.acknowledged).length;

            return (
              <div 
                key={p.id} 
                onClick={() => handleSelectPatient(p.id)}
                className="bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated transition-all cursor-pointer relative"
              >
                {unacknowledged > 0 && (
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-destructive/10 text-destructive px-2 py-1 rounded-full text-xs font-bold animate-pulse">
                    <AlertTriangle className="w-3 h-3" /> {unacknowledged}
                  </div>
                )}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center">
                    <User className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground line-clamp-1">{p.name}</h2>
                    <p className="text-sm text-muted-foreground">{p.age} yrs • {p.gender}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded-xl bg-muted/50">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                       <Brain className="w-4 h-4 text-primary" /> Risk Score
                    </span>
                    <span className={`font-bold ${insight.riskLevel === 'low' ? 'text-success' : insight.riskLevel === 'medium' ? 'text-warning' : 'text-destructive'}`}>
                      {insight.riskScore}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-border flex justify-between items-center text-primary font-semibold text-sm">
                  View full dashboard <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
