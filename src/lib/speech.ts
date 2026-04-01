/**
 * Helpers for browser Text-to-Speech (speechSynthesis)
 */

let voices: SpeechSynthesisVoice[] = [];

// Ensure voices are loaded before the first use
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  voices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    console.log("CareGuard AI: Voices updated", voices.length);
  };
}

export function speakText(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    console.error("CareGuard AI: Speech Synthesis not supported");
    return;
  }

  // Cancel any currently playing speech to prevent overlap
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.95; // Slightly slower for elderly comprehension
  utterance.pitch = 1.0;
  
  // Refresh voices if empty
  if (voices.length === 0) {
    voices = window.speechSynthesis.getVoices();
  }

  if (voices.length > 0) {
    // Prefer Google US English, Microsoft Zira, or any female en-US voice
    const preferredVoice = voices.find(
      v => v.lang === "en-US" && (v.name.includes("Google") || v.name.includes("Zira") || v.name.includes("Female") || v.name.includes("Natural"))
    ) || voices.find(v => v.lang.startsWith("en"));
    
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
  }

  // Debugging info
  console.log(`CareGuard Voice Model: Speaking: "${text}"`);
  window.speechSynthesis.speak(utterance);
}
