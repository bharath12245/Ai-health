import { useCareGuard } from "@/context/CareGuardContext";
import { DashboardNav } from "@/pages/PatientDashboard";
import { Heart, Activity, Moon, Footprints, Brain, TrendingUp } from "lucide-react";
import { LineChart, Line, AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { LogVitalsForm } from "@/components/LogVitalsForm";

export default function HealthPage() {
  const { patient, vitals, insight, userRole } = useCareGuard();
  if (!patient) return null;

  const hrData = vitals.slice(-30).map((v, i) => ({ idx: i, hr: v.heartRate }));
  const activityData = vitals.slice(-30).map((v, i) => ({ idx: i, activity: v.activity }));
  const stepsData = vitals.slice(-30).map((v, i) => ({ idx: i, steps: v.steps }));

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav role={userRole} />
      <main className="container py-8">
        <h1 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2">Health Monitoring</h1>
        <p className="text-muted-foreground text-elderly mb-8">Real-time vitals and health analytics for {patient.name}</p>

        <LogVitalsForm />

        {/* Live Vitals Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Heart, label: "Heart Rate", value: vitals.length > 0 ? `${vitals[vitals.length - 1].heartRate} BPM` : "--", color: "text-destructive", bg: "bg-destructive/10", status: "Live" },
            { icon: Activity, label: "Activity Level", value: vitals.length > 0 ? `${vitals[vitals.length - 1].activity}%` : "--", color: "text-primary", bg: "bg-primary/10", status: "Live" },
            { icon: Moon, label: "Sleep Quality", value: insight ? `${insight.sleepQuality}%` : "--", color: "text-secondary", bg: "bg-secondary/10", status: "Today" },
            { icon: Footprints, label: "Steps Today", value: vitals.length > 0 ? vitals[vitals.length - 1].steps.toLocaleString() : "--", color: "text-warning", bg: "bg-warning/10", status: "Live" },
          ].map(card => (
            <div key={card.label} className="bg-card rounded-2xl p-5 shadow-card border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                  <card.icon className={`w-5 h-5 ${card.color}`} />
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${card.status === "Live" ? "bg-success/10 text-success animate-pulse" : "bg-muted text-muted-foreground"}`}>
                  {card.status}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <p className="text-2xl font-extrabold text-foreground">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-destructive" /> Heart Rate
            </h2>
            <div className="h-56">
              {hrData.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hrData}>
                    <defs>
                      <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <YAxis domain={[50, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                    <Area type="monotone" dataKey="hr" stroke="hsl(var(--destructive))" fill="url(#hrGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : <div className="h-full flex items-center justify-center text-muted-foreground">Collecting data...</div>}
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" /> Activity Level
            </h2>
            <div className="h-56">
              {activityData.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={activityData}>
                    <defs>
                      <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <YAxis domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                    <Area type="monotone" dataKey="activity" stroke="hsl(var(--primary))" fill="url(#actGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : <div className="h-full flex items-center justify-center text-muted-foreground">Collecting data...</div>}
            </div>
          </div>
        </div>

        {/* AI Analysis */}
        {insight && (
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" /> AI Health Analysis
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Risk Score</p>
                <p className={`text-4xl font-extrabold ${insight.riskLevel === "low" ? "text-success" : insight.riskLevel === "medium" ? "text-warning" : "text-destructive"}`}>
                  {insight.riskScore}
                </p>
                <p className={`text-sm font-semibold capitalize ${insight.riskLevel === "low" ? "text-success" : insight.riskLevel === "medium" ? "text-warning" : "text-destructive"}`}>
                  {insight.riskLevel} risk
                </p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Medication</p>
                <p className="text-4xl font-extrabold text-primary">{insight.medicationAdherence}%</p>
                <p className="text-sm text-muted-foreground">Adherence</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Activity</p>
                <p className="text-4xl font-extrabold text-secondary">{insight.activityScore}%</p>
                <p className="text-sm text-muted-foreground">Score</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Sleep</p>
                <p className="text-4xl font-extrabold text-warning">{insight.sleepQuality}%</p>
                <p className="text-sm text-muted-foreground">Quality</p>
              </div>
            </div>
            <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20">
              <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" /> Recommendations
              </h3>
              <ul className="space-y-1">
                {insight.recommendations.map((rec, i) => (
                  <li key={i} className="text-muted-foreground text-elderly flex gap-2">
                    <span className="text-primary font-bold">•</span> {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
