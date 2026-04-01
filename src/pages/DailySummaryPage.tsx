import { useCareGuard } from "@/context/CareGuardContext";
import { DashboardNav } from "@/pages/PatientDashboard";
import { Heart, Activity, Moon, Footprints, Pill, Brain, TrendingUp, Calendar, Check, X, Sun, Sunset, Clock, Shield } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from "recharts";

export default function DailySummaryPage() {
  const { patient, vitals, insight } = useCareGuard();
  if (!patient) return null;

  const now = new Date();
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  // Medication summary
  const totalDoses = patient.medications.reduce((s, m) => s + m.takenToday.length, 0);
  const takenDoses = patient.medications.reduce((s, m) => s + m.takenToday.filter(Boolean).length, 0);
  const missedDoses = totalDoses - takenDoses;
  const adherence = totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 100;

  // Vitals summary
  const avgHR = vitals.length > 0 ? Math.round(vitals.reduce((s, v) => s + v.heartRate, 0) / vitals.length) : 0;
  const minHR = vitals.length > 0 ? Math.min(...vitals.map(v => v.heartRate)) : 0;
  const maxHR = vitals.length > 0 ? Math.max(...vitals.map(v => v.heartRate)) : 0;
  const avgActivity = vitals.length > 0 ? Math.round(vitals.reduce((s, v) => s + v.activity, 0) / vitals.length) : 0;
  const totalSteps = vitals.length > 0 ? vitals[vitals.length - 1].steps : 0;
  const avgSleep = vitals.length > 0 ? +(vitals.reduce((s, v) => s + v.sleepHours, 0) / vitals.length).toFixed(1) : 0;

  const hrData = vitals.slice(-30).map((v, i) => ({ time: i, hr: v.heartRate }));
  const activityData = vitals.slice(-30).map((v, i) => ({ time: i, activity: v.activity }));

  // Time period analysis
  const hour = now.getHours();
  const periodIcon = hour < 12 ? Sun : hour < 18 ? Sunset : Moon;
  const periodLabel = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";

  // Health grade
  const healthGrade = adherence >= 90 && avgActivity >= 40 ? "A" :
    adherence >= 70 && avgActivity >= 25 ? "B" :
    adherence >= 50 ? "C" : "D";
  const gradeColor = healthGrade === "A" ? "text-success" : healthGrade === "B" ? "text-primary" : healthGrade === "C" ? "text-warning" : "text-destructive";

  return (
    <div className="min-h-screen bg-background">
      <DashboardNav role="patient" />
      <main className="container py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Calendar className="w-5 h-5" />
              <span className="text-elderly">{dateStr}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground">Daily Health Summary</h1>
            <p className="text-muted-foreground text-elderly">{periodLabel} report for {patient.name}</p>
          </div>
          <div className="text-center bg-card rounded-2xl p-5 shadow-card border border-border">
            <p className="text-sm text-muted-foreground">Health Grade</p>
            <p className={`text-5xl font-extrabold ${gradeColor}`}>{healthGrade}</p>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { icon: Heart, label: "Avg Heart Rate", value: `${avgHR} BPM`, sub: `${minHR}-${maxHR} range`, color: "text-destructive", bg: "bg-destructive/10" },
            { icon: Activity, label: "Activity Level", value: `${avgActivity}%`, sub: avgActivity >= 50 ? "Active" : "Low", color: "text-primary", bg: "bg-primary/10" },
            { icon: Footprints, label: "Steps", value: totalSteps.toLocaleString(), sub: totalSteps >= 3000 ? "On track" : "Below target", color: "text-warning", bg: "bg-warning/10" },
            { icon: Moon, label: "Sleep", value: `${avgSleep}h`, sub: avgSleep >= 7 ? "Good" : "Needs improvement", color: "text-secondary", bg: "bg-secondary/10" },
            { icon: Pill, label: "Medication", value: `${takenDoses}/${totalDoses}`, sub: `${adherence}% adherence`, color: "text-primary", bg: "bg-primary/10" },
          ].map(card => (
            <div key={card.label} className="bg-card rounded-2xl p-5 shadow-card border border-border">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center mb-3`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
              <p className="text-sm text-muted-foreground">{card.label}</p>
              <p className="text-2xl font-extrabold text-foreground">{card.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{card.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Heart Rate Throughout Day */}
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-destructive" /> Heart Rate Today
            </h2>
            <div className="h-48">
              {hrData.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hrData}>
                    <defs>
                      <linearGradient id="hrGradSum" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <YAxis domain={[50, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                    <Area type="monotone" dataKey="hr" stroke="hsl(var(--destructive))" fill="url(#hrGradSum)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : <div className="h-full flex items-center justify-center text-muted-foreground">Collecting data...</div>}
            </div>
          </div>

          {/* Activity Chart */}
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" /> Activity Level Today
            </h2>
            <div className="h-48">
              {activityData.length > 1 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <YAxis domain={[0, 100]} tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                    <Bar dataKey="activity" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : <div className="h-full flex items-center justify-center text-muted-foreground">Collecting data...</div>}
            </div>
          </div>
        </div>

        {/* Medication Detail */}
        <div className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Pill className="w-5 h-5 text-primary" /> Medication Report
          </h2>
          <div className="grid gap-3">
            {patient.medications.map(med => (
              <div key={med.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border">
                <div>
                  <h3 className="font-bold text-foreground text-lg">{med.name}</h3>
                  <p className="text-sm text-muted-foreground">{med.dosage} • {med.times.join(", ")}</p>
                </div>
                <div className="flex gap-2">
                  {med.takenToday.map((taken, i) => (
                    <div key={i} className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      taken ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                    }`}>
                      {taken ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/20">
            <span className="font-semibold text-foreground">Overall Adherence</span>
            <div className="flex items-center gap-3">
              <div className="w-32 h-3 rounded-full bg-muted">
                <div className="h-3 rounded-full gradient-primary transition-all" style={{ width: `${adherence}%` }} />
              </div>
              <span className={`font-extrabold text-xl ${adherence >= 80 ? "text-success" : adherence >= 50 ? "text-warning" : "text-destructive"}`}>
                {adherence}%
              </span>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        {insight && (
          <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-primary" /> AI Health Recommendations
            </h2>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="text-center p-5 rounded-xl bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Daily Risk Score</p>
                <p className={`text-4xl font-extrabold ${
                  insight.riskLevel === "low" ? "text-success" : insight.riskLevel === "medium" ? "text-warning" : "text-destructive"
                }`}>{insight.riskScore}/100</p>
                <p className={`text-sm font-semibold capitalize ${
                  insight.riskLevel === "low" ? "text-success" : insight.riskLevel === "medium" ? "text-warning" : "text-destructive"
                }`}>{insight.riskLevel} risk</p>
              </div>
              <div className="text-center p-5 rounded-xl bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Activity Score</p>
                <p className="text-4xl font-extrabold text-primary">{insight.activityScore}%</p>
                <p className="text-sm text-muted-foreground">{insight.activityScore >= 50 ? "Good" : "Needs improvement"}</p>
              </div>
              <div className="text-center p-5 rounded-xl bg-muted">
                <p className="text-sm text-muted-foreground mb-1">Sleep Quality</p>
                <p className="text-4xl font-extrabold text-secondary">{insight.sleepQuality}%</p>
                <p className="text-sm text-muted-foreground">{insight.sleepQuality >= 75 ? "Restful" : "Poor"}</p>
              </div>
            </div>
            <div className="space-y-3">
              {insight.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <TrendingUp className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium text-foreground text-elderly">{rec}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Statement */}
            <div className="mt-6 p-5 rounded-xl gradient-primary">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-primary-foreground" />
                <h3 className="font-bold text-primary-foreground text-lg">Summary</h3>
              </div>
              <p className="text-primary-foreground/90 text-elderly">
                {patient.name}'s health status is{" "}
                <strong>{insight.riskLevel === "low" ? "stable" : insight.riskLevel === "medium" ? "moderate" : "concerning"}</strong>.
                {" "}Medication adherence is at {adherence}%{adherence < 80 ? " — improvement recommended" : " — keep it up"}.
                {" "}{avgActivity >= 50 ? "Activity levels are healthy." : "Consider increasing daily activity."}
                {" "}{avgSleep >= 7 ? "Sleep quality is good." : "More rest may be beneficial."}
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
