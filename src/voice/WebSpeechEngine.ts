import { IVoiceEngine, VoiceEngineState, VoiceEngineOptions } from './IVoiceEngine';

/**
 * Web Speech API implementation for immediate testing
 * Uses Chrome's built-in speech recognition
 */
export class WebSpeechEngine implements IVoiceEngine {
  private recognition: any = null;
  private state: VoiceEngineState = 'idle';
  
  private resultCallback: ((text: string, isFinal: boolean) => void) | null = null;
  private errorCallback: ((error: Error) => void) | null = null;
  private stateCallback: ((state: VoiceEngineState) => void) | null = null;

  constructor(options: VoiceEngineOptions = {}) {
    // Web Speech API doesn't use these options, but we accept them for interface compatibility
  }

  isSupported(): boolean {
    return !!(
      'webkitSpeechRecognition' in window ||
      'SpeechRecognition' in window
    );
  }

  async initialize(): Promise<void> {
    if (!this.isSupported()) {
      throw new Error('Web Speech API not supported in this browser');
    }

    this.setState('loading');

    try {
      // @ts-ignore - webkit prefix
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();

      // Configure for continuous listening
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      // Handle results
      this.recognition.onresult = (event: any) => {
        const results = event.results;
        const lastResult = results[results.length - 1];
        const transcript = lastResult[0].transcript;
        const isFinal = lastResult.isFinal;

        if (this.resultCallback) {
          this.resultCallback(transcript, isFinal);
        }
      };

      // Handle errors
      this.recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (this.errorCallback) {
          this.errorCallback(new Error(event.error));
        }
      };

      // Handle end (auto-restart if we're supposed to be listening)
      this.recognition.onend = () => {
        if (this.state === 'listening') {
          // Auto-restart to keep listening
          try {
            this.recognition.start();
          } catch (e) {
            // Ignore if already started
          }
        }
      };

      this.setState('ready');
    } catch (error) {
      this.setState('error');
      throw error;
    }
  }

  async start(): Promise<void> {
    if (!this.recognition) {
      throw new Error('Engine not initialized');
    }

    try {
      this.recognition.start();
      this.setState('listening');
    } catch (error: any) {
      // If already started, just update state
      if (error.message && error.message.includes('already started')) {
        this.setState('listening');
      } else {
        throw error;
      }
    }
  }

  stop(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {
        // Ignore errors on stop
      }
      this.setState('ready');
    }
  }

  onResult(callback: (text: string, isFinal: boolean) => void): void {
    this.resultCallback = callback;
  }

  onError(callback: (error: Error) => void): void {
    this.errorCallback = callback;
  }

  onStateChange(callback: (state: VoiceEngineState) => void): void {
    this.stateCallback = callback;
  }

  getState(): VoiceEngineState {
    return this.state;
  }

  dispose(): void {
    this.stop();
    this.recognition = null;
    this.setState('idle');
  }

  private setState(state: VoiceEngineState): void {
    this.state = state;
    if (this.stateCallback) {
      this.stateCallback(state);
    }
  }
}

