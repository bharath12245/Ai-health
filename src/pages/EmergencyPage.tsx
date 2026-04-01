import { useCareGuard } from "@/context/CareGuardContext";
import { DashboardNav } from "@/pages/PatientDashboard";
import { AlertTriangle, Check, MapPin, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const severityConfig = {
  low: { bg: "bg-primary/10", border: "border-primary/30", text: "text-primary", label: "Low" },
  medium: { bg: "bg-warning/10", border: "border-warning/30", text: "text-warning", label: "Medium" },
  high: { bg: "bg-destructive/10", border: "border-destructive/30", text: "text-destructive", label: "High" },
  critical: { bg: "bg-destructive/20", border: "border-destructive/50", text: "text-destructive", label: "Critical" },
};

const typeLabels = {
  fall: "Fall Detected",
  inactivity: "Inactivity Alert",
  missed_medication: "Missed Medication",
  abnormal_vitals: "Abnormal Vitals",
};

export default function EmergencyPage() {
  const { alerts, acknowledgeAlert, patient, userRole } = useCareGuard();

  const active = alerts.filter(a => !a.acknowledged);
  const resolved = alerts.filter(a => a.acknowledged);

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav role={userRole} />
      <main className="container py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">Emergency Alerts</h1>
            <p className="text-muted-foreground text-elderly">Real-time safety monitoring for {patient?.name}</p>
          </div>
          {active.length > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive font-bold animate-pulse">
              <AlertTriangle className="w-5 h-5" /> {active.length} Active
            </div>
          )}
        </div>

        {active.length === 0 && resolved.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">All Clear</h2>
            <p className="text-muted-foreground text-elderly">No emergency alerts. The system is actively monitoring.</p>
          </div>
        )}

        {active.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-foreground mb-4">Active Alerts</h2>
            <div className="space-y-3">
              {active.map(alert => {
                const config = severityConfig[alert.severity];
                return (
                  <div key={alert.id} className={`p-5 rounded-2xl border-2 ${config.border} ${config.bg}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className={`w-6 h-6 ${config.text} mt-0.5 ${alert.severity === "critical" ? "animate-pulse" : ""}`} />
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${config.bg} ${config.text} border ${config.border}`}>
                              {config.label}
                            </span>
                            <span className="text-sm font-semibold text-foreground">{typeLabels[alert.type]}</span>
                          </div>
                          <p className="text-foreground text-lg font-medium">{alert.message}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {new Date(alert.timestamp).toLocaleTimeString()}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {patient?.address || "Home"}</span>
                          </div>
                        </div>
                      </div>
                      <Button className="gradient-primary border-0 text-primary-foreground rounded-xl px-5"
                        onClick={() => acknowledgeAlert(alert.id)}>
                        <Check className="w-4 h-4 mr-1" /> Acknowledge
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {resolved.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-foreground mb-4">Resolved ({resolved.length})</h2>
            <div className="space-y-2">
              {resolved.slice(-10).reverse().map(alert => (
                <div key={alert.id} className="p-4 rounded-xl bg-muted/50 border border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-success" />
                    <div>
                      <span className="font-medium text-foreground">{typeLabels[alert.type]}</span>
                      <span className="text-muted-foreground ml-2 text-sm">{alert.message}</span>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
