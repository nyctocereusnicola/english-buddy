// ============================================================
// English Buddy - Speech Engine
// Uses browser TTS (speaking) + optional SpeechRecognition (recording)
// Note: SpeechRecognition may not work in China (Google servers blocked)
// ============================================================

class SpeechEngine {
  constructor() {
    this.synth = window.speechSynthesis;
    this.recognition = null;
    this.isListening = false;
    this.onResult = null;
    this.onInterim = null;
    this.recognitionUnavailable = false;
    this.initRecognition();
  }

  initRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported in this browser');
      this.recognitionUnavailable = true;
      return;
    }
    this.recognition = new SpeechRecognition();
    this.recognition.lang = CONFIG.RECOGNITION_LANG;
    this.recognition.interimResults = true;
    this.recognition.continuous = false;
    this.recognition.maxAlternatives = 1;

    this.recognition.onresult = (event) => {
      let transcript = '';
      let isFinal = false;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
        if (event.results[i].isFinal) isFinal = true;
      }
      if (isFinal && this.onResult) {
        this.onResult(transcript.trim());
      } else if (this.onInterim) {
        this.onInterim(transcript.trim());
      }
    };

    this.recognition.onerror = (event) => {
      console.warn('Speech recognition error:', event.error);
      this.isListening = false;
      // network error = Google servers unreachable (common in China)
      if (event.error === 'network' || event.error === 'not-allowed') {
        this.recognitionUnavailable = true;
        if (this.onResult) {
          this.onResult('__RECOGNITION_UNAVAILABLE__');
        }
        return;
      }
      if (event.error === 'no-speech') {
        if (this.retryCount < 1) {
          this.retryCount++;
          setTimeout(() => this._startInternal(), 500);
          return;
        }
      }
      this.retryCount = 0;
    };

    this.recognition.onend = () => {
      this.isListening = false;
    };

    this.retryCount = 0;
  }

  isSupported() {
    return !!this.recognition;
  }

  isRecognitionAvailable() {
    return !!this.recognition && !this.recognitionUnavailable;
  }

  start(callbacks) {
    if (!this.recognition) {
      if (callbacks?.onResult) {
        callbacks.onResult('__RECOGNITION_UNAVAILABLE__');
      }
      return false;
    }
    if (this.recognitionUnavailable) {
      if (callbacks?.onResult) {
        callbacks.onResult('__RECOGNITION_UNAVAILABLE__');
      }
      return false;
    }
    this.onResult = callbacks?.onResult || null;
    this.onInterim = callbacks?.onInterim || null;
    this.retryCount = 0;
    return this._startInternal();
  }

  _startInternal() {
    try {
      this.recognition.start();
      this.isListening = true;
      return true;
    } catch (e) {
      console.warn('Could not start recognition:', e);
      return false;
    }
  }

  stop() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) { /* ignore */ }
      this.isListening = false;
    }
  }

  /**
   * Speak text using browser TTS (works everywhere!)
   */
  speak(text, options = {}) {
    return new Promise((resolve) => {
      if (!this.synth) {
        console.warn('Speech synthesis not available');
        resolve();
        return;
      }
      this.synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = options.lang || CONFIG.SPEECH_LANG;
      utterance.rate = options.rate || CONFIG.SPEECH_RATE;
      utterance.pitch = options.pitch || CONFIG.SPEECH_PITCH;
      utterance.volume = 1;

      // Use a good English voice
      const voices = this.synth.getVoices();
      const preferredVoice = voices.find(
        (v) => v.lang.startsWith('en') &&
          (v.name.includes('Google') ||
           v.name.includes('Microsoft') ||
           v.name.includes('Samantha') ||
           v.name.includes('Daniel') ||
           v.name.includes('Karen'))
      );
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onend = () => resolve();
      utterance.onerror = (e) => {
        console.warn('Speech error:', e);
        resolve();
      };
      this.synth.speak(utterance);
    });
  }

  /**
   * Speak a sentence slowly for shadow reading
   */
  async speakForShadow(text) {
    return this.speak(text, { rate: 0.75 });
  }

  /**
   * Compare user speech to target text (simple word overlap)
   */
  compareSpeech(userText, targetText) {
    const normalize = (t) => t.toLowerCase().replace(/[^\w\s]/g, '').trim();
    const userWords = normalize(userText).split(/\s+/);
    const targetWords = normalize(targetText).split(/\s+/);

    let matched = 0;
    const targetSet = new Set(targetWords);
    userWords.forEach((w) => {
      if (targetSet.has(w)) matched++;
    });

    const accuracy = targetWords.length > 0 ? matched / targetWords.length : 0;
    return {
      accuracy: Math.round(accuracy * 100),
      totalWords: targetWords.length,
      matchedWords: matched,
      userText,
      targetText
    };
  }
}

const speech = new SpeechEngine();

// Preload voices
if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}
