import { useState, useRef } from "react";
import { Mic, Loader2, X, Volume2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { useCareGuard } from "@/context/CareGuardContext"; 
import { playSuccessSound } from "@/lib/notifications";
import { speakText } from "@/lib/speech";

export function VoiceAssistant() {
  const { patient, vitals, insight } = useCareGuard();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const recognitionRef = useRef<any>(null); // Track instance across renders
  const navigate = useNavigate();

  const latestVital = vitals.length > 0 ? vitals[vitals.length - 1] : null;

  const startListening = () => {
    // Check for browser support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Voice recognition is not supported in this browser.", { description: "Please use Google Chrome or Edge."});
      return;
    }

    try {
      // Create a FRESH instance each time to prevent 'stopped' object errors
      const rec = new SpeechRecognition();
      rec.continuous = false; // We process one command at a time
      rec.interimResults = true; // For live transcription feedback
      rec.lang = "en-US";

      rec.onstart = () => {
        setIsListening(true);
        setTranscript("");
        console.log("CareGuard Voice Engine: Listening...");
      };

      rec.onresult = (event: any) => {
        let currentTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
        
        if (event.results[0].isFinal) {
          const command = event.results[0][0].transcript.toLowerCase();
          console.log(`CareGuard Voice Engine: Command received: "${command}"`);
          handleVoiceCommand(command);
        }
      };

      rec.onerror = (event: any) => {
        console.error("CareGuard Voice Engine: Error:", event.error);
        setIsListening(false);
        if (event.error === "no-speech") {
          // Fallback silently or small toast
        } else if (event.error === "not-allowed") {
          toast.error("Microphone access denied", { description: "Please allow microphone permissions in your browser settings." });
        } else {
          toast.error(`Voice error: ${event.error}`);
        }
      };

      rec.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
        console.log("CareGuard Voice Engine: Stopped.");
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (e) {
      console.error("CareGuard Voice Engine: Failed to start", e);
      setIsListening(false);
    }
  };

  const handleVoiceCommand = (command: string) => {
    playSuccessSound();
    let handled = false;
    
    // --- Data-Driven Conversational Logic ---
    if (command.includes("heart rate") || command.includes("bpm")) {
      if (latestVital) {
        const msg = `Your last heart rate was ${latestVital.heartRate} beats per minute.`;
        speakText(msg);
        toast.success(msg);
      } else {
        speakText("I don't have your heart rate data yet.");
      }
      handled = true;
    } else if (command.includes("sleep")) {
      if (latestVital) {
        const msg = `You slept for ${latestVital.sleepHours} hours.`;
        speakText(msg);
        toast.success(msg);
      } else {
        speakText("I don't have your sleep data yet.");
      }
      handled = true;
    } else if (command.includes("steps")) {
      if (latestVital) {
        const msg = `You have walked ${latestVital.steps} steps today.`;
        speakText(msg);
        toast.success(msg);
      } else {
        speakText("I don't have your step count for today.");
      }
      handled = true;
    } else if (command.includes("medication") || command.includes("pill")) {
      if (command.includes("what") || command.includes("list")) {
        const medNames = patient?.medications.map(m => m.name).join(", ");
        const msg = patient ? `Your medications are ${medNames}.` : "I don't see any medications listed.";
        speakText(msg);
        toast.info(msg);
        handled = true;
      } else {
        speakText("Here are your medications.");
        navigate("/medications");
        handled = true;
      }
    } else if (command.includes("doctor") || command.includes("physician")) {
      if (patient) {
        const msg = `Your doctor is ${patient.healthProfile.doctorName}. Their number is ${patient.healthProfile.doctorPhone}.`;
        speakText(msg);
        toast.info(msg);
      } else {
        speakText("I don't have your doctor's information.");
      }
      handled = true;
    } else if (command.includes("health") || command.includes("vitals") || command.includes("risk")) {
      if (command.includes("am i healthy") || command.includes("risk")) {
        if (insight) {
          const msg = `Your current risk score is ${insight.riskScore}, which is a ${insight.riskLevel} risk level.`;
          speakText(msg);
          toast.success(msg);
        } else {
          speakText("I'm still analyzing your data.");
        }
        handled = true;
      } else {
        speakText("Opening your health data.");
        navigate("/health");
        handled = true;
      }
    } else if (command.includes("memory") || command.includes("photo") || command.includes("album")) {
      speakText("Opening your memory album.");
      navigate("/memory");
      handled = true;
    } else if (command.includes("emergency") || command.includes("help") || command.includes("alert")) {
      speakText("Opening the emergency page.");
      navigate("/emergency");
      handled = true;
    } else if (command.includes("dashboard") || command.includes("home")) {
      speakText("Going back to the dashboard.");
      navigate("/dashboard");
      handled = true;
    }
    
    if (!handled) {
      speakText("I didn't quite catch that. Try asking about your heart rate or help.");
      toast.info("Command not recognized", { description: `I heard: "${command}".` });
    }
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
    } else {
      startListening();
    }
  };

  return (
    <>
      {/* Visual Overlay for Accessibility */}
      {isListening && (
        <div className="fixed inset-x-0 bottom-24 mx-auto max-w-sm md:max-w-md bg-card/95 backdrop-blur-md border-2 border-primary/50 shadow-elevated rounded-2xl p-6 z-50 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2 text-primary">
              <Volume2 className="w-6 h-6 animate-pulse" /> Listening...
            </h3>
            <button onClick={toggleListening} className="text-muted-foreground hover:text-foreground bg-muted hover:bg-muted-foreground/20 p-2 rounded-full transition-colors">
               <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-2xl font-medium text-foreground min-h-[40px] italic">
            "{transcript || "Say a command..."}"
          </p>
          <div className="text-sm font-semibold text-muted-foreground mt-6 text-elderly border-t border-border pt-4">
            <p className="mb-2">Suggestions:</p>
            <div className="flex flex-wrap gap-2 text-xs font-normal">
              <span className="bg-primary/10 text-primary px-2 py-1 rounded-md cursor-help">"What is my heart rate?"</span>
              <span className="bg-primary/10 text-primary px-2 py-1 rounded-md cursor-help">"What is my risk?"</span>
              <span className="bg-primary/10 text-primary px-2 py-1 rounded-md cursor-help">"Go home"</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <Button
        variant="default"
        size="icon"
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.2)] z-50 transition-all duration-300 ${
          isListening ? "bg-destructive hover:bg-destructive/90 scale-110 animate-pulse" : "bg-primary hover:bg-primary/90 hover:scale-105"
        }`}
        onClick={toggleListening}
      >
        {isListening ? (
          <Loader2 className="w-8 h-8 text-white animate-spin" />
        ) : (
          <Mic className="w-8 h-8 text-white" />
        )}
      </Button>
    </>
  );
}
