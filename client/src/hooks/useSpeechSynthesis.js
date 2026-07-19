/**
 * Simple wrapper around the browser's built-in SpeechSynthesis (TTS).
 * No hook state needed since we just fire-and-forget speech.
 */
export function speakText(text) {
  if (!window.speechSynthesis) return;

  // Stop anything currently being spoken before starting new speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  
  // Try to find a better, more natural voice
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    // 1. Prioritize Google voices (Chrome) or voices explicitly labeled "Natural"
    let bestVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Natural"));
    
    // 2. Fallback to known good OS voices (Zira for Windows, Samantha for Mac)
    if (!bestVoice) {
      bestVoice = voices.find(v => v.lang.startsWith("en") && (v.name.includes("Zira") || v.name.includes("Samantha") || v.name.includes("Microsoft")));
    }
    
    // 3. Fallback to any English voice
    if (!bestVoice) {
      bestVoice = voices.find(v => v.lang.startsWith("en"));
    }
    
    if (bestVoice) {
      utterance.voice = bestVoice;
    }
  }

  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  window.speechSynthesis?.cancel();
}
