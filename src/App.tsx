import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CareGuardProvider } from "@/context/CareGuardContext";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import OnboardingPage from "./pages/OnboardingPage";
import PatientDashboard from "./pages/PatientDashboard";
import MedicationsPage from "./pages/MedicationsPage";
import HealthPage from "./pages/HealthPage";
import EmergencyPage from "./pages/EmergencyPage";
import CaregiverDashboard from "./pages/CaregiverDashboard";
import DailySummaryPage from "./pages/DailySummaryPage";
import MemoryPage from "./pages/MemoryPage";
import NotFound from "./pages/NotFound";
import { VoiceAssistant } from "./components/VoiceAssistant";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CareGuardProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/dashboard" element={<PatientDashboard />} />
            <Route path="/medications" element={<MedicationsPage />} />
            <Route path="/health" element={<HealthPage />} />
            <Route path="/emergency" element={<EmergencyPage />} />
            <Route path="/caregiver" element={<CaregiverDashboard />} />
            <Route path="/summary" element={<DailySummaryPage />} />
            <Route path="/memory" element={<MemoryPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <VoiceAssistant />
        </BrowserRouter>
      </CareGuardProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
