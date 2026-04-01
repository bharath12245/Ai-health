import { useCareGuard } from "@/context/CareGuardContext";
import { getGreeting } from "@/lib/careguard-data";
import { Heart, Activity, Moon, Footprints, Pill, AlertTriangle, Brain, Shield, Bell, LogOut, Users, BarChart3, FileText, BellRing, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, Link } from "react-router-dom";
import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts";

function DashboardNav({ role }: { role: "patient" | "caregiver" }) {
  const { logout, alerts } = useCareGuard();
  const navigate = useNavigate();
  const unacknowledged = alerts.filter(a => !a.acknowledged).length;

  return (
    <header className="sticky top-0 z-50 bg-card/90 backdrop-blur-lg border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">CareGuard</span>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          {role === "patient" ? (
            <>
              <Link to="/dashboard" className="px-4 py-2 rounded-lg text-base font-medium text-foreground hover:bg-muted transition-colors">Dashboard</Link>
              <Link to="/health" className="px-4 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted transition-colors">Health</Link>
              <Link to="/medications" className="px-4 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted transition-colors">Medications</Link>
              <Link to="/summary" className="px-4 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted transition-colors">Summary</Link>
              <Link to="/memory" className="px-4 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted transition-colors">Memory Album</Link>
              <Link to="/emergency" className="px-4 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted transition-colors relative">
                Alerts
                {unacknowledged > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">{unacknowledged}</span>}
              </Link>
            </>
          ) : (
            <>
              <Link to="/caregiver" className="px-4 py-2 rounded-lg text-base font-medium text-foreground hover:bg-muted transition-colors">Overview</Link>
              <Link to="/health" className="px-4 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted transition-colors">Health Data</Link>
              <Link to="/emergency" className="px-4 py-2 rounded-lg text-base font-medium text-muted-foreground hover:bg-muted transition-colors relative">
                Alerts
                {unacknowledged > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">{unacknowledged}</span>}
              </Link>
            </>
          )}
        </nav>
        <Button variant="ghost" className="text-base text-muted-foreground" onClick={() => { logout(); navigate("/"); }}>
          <LogOut className="w-5 h-5 mr-1" /> Logout
        </Button>
      </div>
    </header>
  );
}

export { DashboardNav };

export default function PatientDashboard() {
  const { patient, vitals, insight, alerts } = useCareGuard();
  const navigate = useNavigate();

  if (!patient) return null;

  const latestVital = vitals[vitals.length - 1];
  const unacknowledged = alerts.filter(a => !a.acknowledged);
  const heartRateData = vitals.slice(-20).map(v => ({ hr: v.heartRate }));

  const riskColor = insight?.riskLevel === "low" ? "text-success" : insight?.riskLevel === "medium" ? "text-warning" : "text-destructive";

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav role="patient" />

      <main className="container py-8">
        {/* Greeting */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">{getGreeting(patient.name)}</h1>
          <p className="text-muted-foreground text-elderly mt-1">Here's your health overview for today.</p>
        </div>

        {/* Emergency Banner */}
        {unacknowledged.length > 0 && (
          <button onClick={() => navigate("/emergency")}
            className="w-full mb-6 p-4 rounded-2xl bg-destructive/10 border-2 border-destructive/30 flex items-center gap-3 hover:bg-destructive/15 transition-colors">
            <AlertTriangle className="w-6 h-6 text-destructive animate-pulse" />
            <span className="text-lg font-bold text-destructive">{unacknowledged.length} active alert{unacknowledged.length > 1 ? "s" : ""} — Tap to view</span>
          </button>
        )}

        {/* Vital Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Heart, label: "Heart Rate", value: latestVital ? `${latestVital.heartRate} BPM` : "-- BPM", color: "text-destructive", bg: "bg-destructive/10" },
            { icon: Activity, label: "Activity", value: latestVital ? `${latestVital.activity}%` : "--%", color: "text-primary", bg: "bg-primary/10" },
            { icon: Moon, label: "Sleep", value: latestVital ? `${latestVital.sleepHours}h` : "--h", color: "text-secondary", bg: "bg-secondary/10" },
            { icon: Footprints, label: "Steps", value: latestVital ? latestVital.steps.toLocaleString() : "--", color: "text-warning", bg: "bg-warning/10" },
          ].map(card => (
            <div key={card.label} className="bg-card rounded-2xl p-5 shadow-card border border-border">
              <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <p className="text-muted-foreground text-sm font-medium">{card.label}</p>
              <p className="text-2xl font-extrabold text-foreground">{card.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Heart Rate Chart */}
          <div className="lg:col-span-2 bg-card rounded-2xl p-6 shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground">Heart Rate Trend</h2>
              <span className="text-sm text-muted-foreground">Live — updates every 3s</span>
            </div>
            <div className="h-48">
              {heartRateData.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={heartRateData}>
                    <YAxis domain={[50, 100]} hide />
                    <Line type="monotone" dataKey="hr" stroke="hsl(var(--destructive))" strokeWidth={2.5} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">Collecting data...</div>
              )}
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">AI Insights</h2>
            </div>
            {insight ? (
              <div className="space-y-4">
                <div className="text-center p-4 rounded-xl bg-muted">
                  <p className="text-sm text-muted-foreground">Risk Score</p>
                  <p className={`text-4xl font-extrabold ${riskColor}`}>{insight.riskScore}</p>
                  <p className={`text-sm font-semibold capitalize ${riskColor}`}>{insight.riskLevel} risk</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Med Adherence</span>
                    <span className="font-bold text-foreground">{insight.medicationAdherence}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted">
                    <div className="h-2 rounded-full gradient-primary transition-all" style={{ width: `${insight.medicationAdherence}%` }} />
                  </div>
                </div>
                <div className="space-y-2">
                  {insight.recommendations.slice(0, 2).map((rec, i) => (
                    <p key={i} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary">•</span> {rec}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground">Analyzing...</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
          {[
            { icon: Pill, label: "Medications", path: "/medications", color: "text-primary", bg: "bg-primary/10" },
            { icon: BarChart3, label: "Health Data", path: "/health", color: "text-secondary", bg: "bg-secondary/10" },
            { icon: FileText, label: "Daily Summary", path: "/summary", color: "text-success", bg: "bg-success/10" },
            { icon: ImageIcon, label: "Memory Album", path: "/memory", color: "text-destructive", bg: "bg-destructive/10" },
            { icon: Users, label: "Caregiver View", path: "/caregiver", color: "text-warning", bg: "bg-warning/10" },
            { icon: Bell, label: "Alerts", path: "/emergency", color: "text-destructive", bg: "bg-destructive/10" },
          ].map(action => (
            <button key={action.label} onClick={() => navigate(action.path)}
              className="bg-card rounded-2xl p-6 shadow-card border border-border hover:shadow-elevated transition-all text-left">
              <div className={`w-12 h-12 rounded-xl ${action.bg} flex items-center justify-center mb-3`}>
                <action.icon className={`w-6 h-6 ${action.color}`} />
              </div>
              <p className="text-lg font-bold text-foreground">{action.label}</p>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
