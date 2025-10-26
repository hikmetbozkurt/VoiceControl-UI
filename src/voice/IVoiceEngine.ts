/**
 * Unified interface for voice recognition engines
 * Allows swapping between WASM, Web Speech API, or other implementations
 */
export interface IVoiceEngine {
  /**
   * Check if this engine is supported in the current browser
   */
  isSupported(): boolean;

  /**
   * Initialize the engine (load models, workers, etc.)
   * @returns Promise that resolves when ready
   */
  initialize(): Promise<void>;

  /**
   * Start listening for speech
   */
  start(): Promise<void>;

  /**
   * Stop listening
   */
  stop(): void;

  /**
   * Register a callback for recognition results
   * @param callback Function called with recognized text
   */
  onResult(callback: (text: string, isFinal: boolean) => void): void;

  /**
   * Register a callback for errors
   * @param callback Function called when errors occur
   */
  onError(callback: (error: Error) => void): void;

  /**
   * Register a callback for state changes
   * @param callback Function called when engine state changes
   */
  onStateChange(callback: (state: VoiceEngineState) => void): void;

  /**
   * Get current engine state
   */
  getState(): VoiceEngineState;

  /**
   * Clean up resources
   */
  dispose(): void;
}

export type VoiceEngineState = 'idle' | 'loading' | 'ready' | 'listening' | 'processing' | 'error';

export interface VoiceEngineOptions {
  modelPath?: string;
  sampleRate?: number;
}

