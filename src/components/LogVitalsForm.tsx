import { useState } from "react";
import { Heart, Activity, Moon, Footprints } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCareGuard } from "@/context/CareGuardContext";

export function LogVitalsForm() {
  const { addManualVital } = useCareGuard();
  const [heartRate, setHeartRate] = useState(72);
  const [activity, setActivity] = useState(50);
  const [sleepHours, setSleepHours] = useState(8);
  const [steps, setSteps] = useState(3000);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addManualVital({ heartRate, activity, sleepHours, steps });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-card border border-border mb-8">
      <h2 className="text-xl font-bold text-foreground mb-4">Log Manual Vitals</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div>
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
            <Heart className="w-4 h-4 text-destructive" /> Heart Rate (BPM)
          </label>
          <input 
            type="number" 
            value={heartRate} 
            onChange={(e) => setHeartRate(Number(e.target.value))}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary outline-none shadow-sm" 
            required
          />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
            <Activity className="w-4 h-4 text-primary" /> Activity (%)
          </label>
          <input 
            type="number" 
            value={activity} 
            onChange={(e) => setActivity(Number(e.target.value))}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary outline-none shadow-sm" 
            required min={0} max={100}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
            <Moon className="w-4 h-4 text-secondary" /> Sleep (Hours)
          </label>
          <input 
            type="number" 
            value={sleepHours} 
            step="0.5"
            onChange={(e) => setSleepHours(Number(e.target.value))}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary outline-none shadow-sm" 
            required min={0} max={24}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground flex items-center gap-2 mb-1">
            <Footprints className="w-4 h-4 text-warning" /> Steps
          </label>
          <input 
            type="number" 
            value={steps} 
            onChange={(e) => setSteps(Number(e.target.value))}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-primary outline-none shadow-sm" 
            required min={0}
          />
        </div>
      </div>
      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 font-bold text-white rounded-xl shadow-elevated">Save Vitals</Button>
    </form>
  );
}
