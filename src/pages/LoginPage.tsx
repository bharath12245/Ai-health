import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, ArrowRight, Users, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCareGuard } from "@/context/CareGuardContext";

export default function LoginPage() {
  const [email, setEmail] = useState("margaret@example.com");
  const [password, setPassword] = useState("demo1234");
  const [role, setRole] = useState<"patient" | "caregiver">("patient");
  const navigate = useNavigate();
  const { login } = useCareGuard();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(role);
    navigate(role === "caregiver" ? "/caregiver" : "/dashboard");
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">Welcome Back</h1>
          <p className="text-muted-foreground text-elderly mt-2">Sign in to CareGuard AI</p>
        </div>

        <div className="bg-card rounded-2xl shadow-elevated p-8 border border-border">
          {/* Role Selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              onClick={() => setRole("patient")}
              className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all text-lg font-semibold ${
                role === "patient" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"
              }`}
            >
              <Heart className="w-5 h-5" /> Patient
            </button>
            <button
              type="button"
              onClick={() => setRole("caregiver")}
              className={`flex items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all text-lg font-semibold ${
                role === "caregiver" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"
              }`}
            >
              <Users className="w-5 h-5" /> Caregiver
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <Label className="text-base font-semibold">Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 h-14 text-lg rounded-xl"
                placeholder="Enter your email"
              />
            </div>
            <div>
              <Label className="text-base font-semibold">Password</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 h-14 text-lg rounded-xl"
                placeholder="Enter your password"
              />
            </div>
            <Button type="submit" className="w-full btn-elderly gradient-primary border-0 text-primary-foreground">
              Sign In <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => navigate("/onboarding")}
              className="text-primary text-lg font-medium hover:underline"
            >
              New patient? Set up your account →
            </button>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-muted text-center">
            <p className="text-sm text-muted-foreground">
              <strong>Demo:</strong> Click Sign In to explore with sample data
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
