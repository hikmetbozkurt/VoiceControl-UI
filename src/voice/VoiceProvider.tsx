import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { IVoiceEngine, VoiceEngineState } from "./IVoiceEngine";
import { WebSpeechEngine } from "./WebSpeechEngine";
import { matchCommand, TruckConfigField } from "./commands/command-map";

/**
 * Truck configuration state
 */
export interface TruckConfig {
  cabType: string;
  axleConfig: string;
  enginePower: string;
  transmission: string;
  wheelbase: string;
  color: string;
}

interface VoiceContextValue {
  // Voice engine state
  engineState: VoiceEngineState;
  isListening: boolean;
  hasConsent: boolean;
  micPermissionDenied: boolean;

  // Recognition feedback
  lastHeardPhrase: string;
  lastAppliedAction: string | null;

  // Truck configuration
  config: TruckConfig;

  // Actions
  grantConsent: () => void;
  startListening: () => Promise<void>;
  stopListening: () => void;
  updateConfig: (field: TruckConfigField, value: string) => void;
}

const VoiceContext = createContext<VoiceContextValue | undefined>(undefined);

export const useVoice = () => {
  const context = useContext(VoiceContext);
  if (!context) {
    throw new Error("useVoice must be used within VoiceProvider");
  }
  return context;
};

interface VoiceProviderProps {
  children: React.ReactNode;
}

const DEFAULT_CONFIG: TruckConfig = {
  cabType: "day-cab",
  axleConfig: "4x2",
  enginePower: "320",
  transmission: "manual-12",
  wheelbase: "3.2",
  color: "arctic-white",
};

export const VoiceProvider: React.FC<VoiceProviderProps> = ({ children }) => {
  const [engineState, setEngineState] = useState<VoiceEngineState>("idle");
  const [isListening, setIsListening] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);
  const [micPermissionDenied, setMicPermissionDenied] = useState(false);
  const [lastHeardPhrase, setLastHeardPhrase] = useState("");
  const [lastAppliedAction, setLastAppliedAction] = useState<string | null>(
    null
  );
  const [config, setConfig] = useState<TruckConfig>(DEFAULT_CONFIG);

  const engineRef = useRef<IVoiceEngine | null>(null);

  // Initialize voice engine when consent is granted
  useEffect(() => {
    if (!hasConsent) {
      return;
    }

    const initEngine = async () => {
      try {
        // Create Web Speech API engine for immediate testing
        // Switch to WasmVoiceEngine when Vosk is integrated
        const engine = new WebSpeechEngine();

        // Check if supported
        if (!engine.isSupported()) {
          throw new Error("Voice recognition not supported in this browser");
        }

        // Set up callbacks
        engine.onStateChange((state) => {
          setEngineState(state);
          if (state === "listening" || state === "processing") {
            setIsListening(true);
          } else {
            setIsListening(false);
          }
        });

        engine.onResult((text, isFinal) => {
          setLastHeardPhrase(text);

          // Check for STOP command (processed immediately, even if not final)
          if (text.toLowerCase().includes("stop")) {
            engine.stop();
            setLastAppliedAction("Voice control stopped");
            setTimeout(() => setLastAppliedAction(null), 3000);
            return;
          }

          // Process final results for command matching
          if (isFinal && text.trim()) {
            handleRecognitionResult(text);
          }
        });

        engine.onError((error) => {
          console.error("Voice engine error:", error);
          if (error.message.includes("Microphone access denied")) {
            setMicPermissionDenied(true);
          }
          setIsListening(false);
        });

        // Initialize the engine (load model)
        await engine.initialize();

        engineRef.current = engine;
      } catch (error) {
        console.error("Failed to initialize voice engine:", error);
        setEngineState("error");
      }
    };

    initEngine();

    // Cleanup
    return () => {
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
      }
    };
  }, [hasConsent]);

  const handleRecognitionResult = useCallback((text: string) => {
    // Match text against command map
    const action = matchCommand(text);

    if (action) {
      // Apply the command
      setConfig((prev) => ({
        ...prev,
        [action.field]: action.value,
      }));

      // Update feedback
      setLastAppliedAction(
        `Applied: ${getFieldDisplayName(action.field)} = ${action.displayValue}`
      );

      // Clear feedback after 5 seconds
      setTimeout(() => {
        setLastAppliedAction(null);
      }, 5000);
    }
  }, []);

  const grantConsent = useCallback(() => {
    setHasConsent(true);
  }, []);

  const startListening = useCallback(async () => {
    if (!engineRef.current || engineState !== "ready") {
      return;
    }

    try {
      await engineRef.current.start();
    } catch (error) {
      console.error("Failed to start listening:", error);
      if (error instanceof Error && error.message.includes("denied")) {
        setMicPermissionDenied(true);
      }
    }
  }, [engineState]);

  const stopListening = useCallback(() => {
    if (!engineRef.current) {
      return;
    }

    engineRef.current.stop();
  }, []);

  const updateConfig = useCallback((field: TruckConfigField, value: string) => {
    setConfig((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const value: VoiceContextValue = {
    engineState,
    isListening,
    hasConsent,
    micPermissionDenied,
    lastHeardPhrase,
    lastAppliedAction,
    config,
    grantConsent,
    startListening,
    stopListening,
    updateConfig,
  };

  return (
    <VoiceContext.Provider value={value}>{children}</VoiceContext.Provider>
  );
};

function getFieldDisplayName(field: TruckConfigField): string {
  const displayNames: Record<TruckConfigField, string> = {
    cabType: "Cab Type",
    axleConfig: "Axle Configuration",
    enginePower: "Engine Power",
    transmission: "Transmission",
    wheelbase: "Wheelbase",
    color: "Color",
  };
  return displayNames[field];
}
