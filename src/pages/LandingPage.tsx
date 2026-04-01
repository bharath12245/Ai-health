import { Button } from "@/components/ui/button";
import { Heart, Shield, Bell, Activity, Users, Brain, ArrowRight, Clock, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const features = [
  { icon: Heart, title: "Health Monitoring", desc: "Real-time tracking of vitals, activity, and sleep patterns with AI analysis" },
  { icon: Bell, title: "Smart Reminders", desc: "Intelligent medication schedules with alerts and adherence tracking" },
  { icon: Shield, title: "Emergency Detection", desc: "Fall detection, inactivity monitoring, and instant caregiver alerts" },
  { icon: Brain, title: "AI Health Insights", desc: "Daily risk scoring and personalized health recommendations" },
  { icon: Users, title: "Caregiver Dashboard", desc: "Real-time patient monitoring for family members and caregivers" },
  { icon: Activity, title: "Activity Tracking", desc: "Movement, steps, and daily activity level monitoring" },
];

const stats = [
  { value: "99.2%", label: "Alert Accuracy" },
  { value: "<3s", label: "Response Time" },
  { value: "24/7", label: "Monitoring" },
  { value: "50K+", label: "Seniors Protected" },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">CareGuard AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-elderly">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
            <a href="#impact" className="text-muted-foreground hover:text-foreground transition-colors">Impact</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-base" onClick={() => navigate("/login")}>Sign In</Button>
            <Button className="btn-elderly gradient-primary border-0 text-primary-foreground" onClick={() => navigate("/login")}>
              Get Started <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="container py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Heart className="w-4 h-4" /> AI-Powered Elderly Care Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Keeping Your Loved Ones{" "}
              <span className="text-primary">Safe</span> &{" "}
              <span className="text-secondary">Independent</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              CareGuard AI uses intelligent monitoring, smart reminders, and emergency detection 
              to help elderly individuals live safely at home while keeping caregivers connected.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-elderly gradient-primary border-0 text-primary-foreground shadow-elevated" onClick={() => navigate("/login")}>
                Start Free Trial <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" className="btn-elderly border-2 border-primary text-primary hover:bg-primary/5" onClick={() => navigate("/login")}>
                Caregiver Login <Users className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-primary">{stat.value}</div>
                <div className="text-muted-foreground text-elderly mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
              Comprehensive Elderly Care
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything needed to ensure safety, health, and peace of mind.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 border border-border hover:border-primary/30">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-elderly">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">How CareGuard Works</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", icon: Phone, title: "Quick Setup", desc: "Register the elderly patient with health profile, medications, and emergency contacts" },
              { step: "02", icon: Activity, title: "Smart Monitoring", desc: "AI continuously monitors vitals, activity, and medication adherence in real time" },
              { step: "03", icon: Bell, title: "Instant Alerts", desc: "Caregivers receive immediate notifications for emergencies and health changes" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-sm font-bold text-primary mb-2">Step {item.step}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-elderly">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="impact" className="py-20">
        <div className="container">
          <div className="gradient-primary rounded-3xl p-12 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-4">
              Give Your Loved Ones the Care They Deserve
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Join thousands of families using CareGuard AI to keep their elderly loved ones safe and independent.
            </p>
            <Button className="btn-elderly bg-card text-primary hover:bg-card/90 shadow-elevated" onClick={() => navigate("/login")}>
              Get Started Free <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">CareGuard AI</span>
            </div>
            <p className="text-muted-foreground text-sm">© 2026 CareGuard AI. Empowering elderly independence through technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
