import React from "react";
import { useVoice } from "../voice/VoiceProvider";

/**
 * Push-to-talk microphone button with status indicator
 */
export const VoiceMicButton: React.FC = () => {
  const { engineState, isListening, startListening, stopListening } =
    useVoice();

  const handleClick = () => {
    if (engineState === "ready") {
      // Start listening (continuous mode)
      startListening();
    } else if (isListening) {
      // Stop listening
      stopListening();
    }
  };

  const getButtonStyle = (): React.CSSProperties => {
    if (engineState === "loading") {
      return {
        backgroundColor: "#fbbf24",
        cursor: "not-allowed",
      };
    } else if (isListening) {
      return {
        backgroundColor: "#ef4444",
        transform: "scale(1.1)",
        boxShadow: "0 0 20px rgba(239, 68, 68, 0.6)",
      };
    } else if (engineState === "ready") {
      return {
        backgroundColor: "#3b82f6",
        cursor: "pointer",
      };
    } else {
      return {
        backgroundColor: "#9ca3af",
        cursor: "not-allowed",
      };
    }
  };

  const getStatusText = (): string => {
    switch (engineState) {
      case "idle":
        return "Voice Not Enabled";
      case "loading":
        return "Initializing voice recognition...";
      case "ready":
        return "Ready - Click to Start Voice Control";
      case "listening":
        return '🎤 Listening... (Say "STOP" to end)';
      case "processing":
        return "Processing...";
      case "error":
        return "Error - Check Console";
      default:
        return "Unknown State";
    }
  };

  const isDisabled = engineState !== "ready";

  return (
    <div style={styles.container}>
      <button
        onClick={handleClick}
        disabled={isDisabled}
        style={{
          ...styles.button,
          ...getButtonStyle(),
          transition: "all 0.2s ease",
        }}
        aria-label={
          isListening
            ? "Click to stop listening"
            : "Click to start voice control"
        }
        aria-pressed={isListening}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="23" />
          <line x1="8" y1="23" x2="16" y2="23" />
        </svg>
      </button>

      <div style={styles.statusText} role="status" aria-live="polite">
        {getStatusText()}
      </div>

      {engineState === "ready" && !isListening && (
        <div style={styles.hint}>💡 Click to start, then speak commands</div>
      )}

      {isListening && (
        <div style={styles.hint}>🔴 Say "STOP" to turn off voice control</div>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    padding: "20px",
  },
  button: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    border: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "32px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
  },
  statusText: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
    textAlign: "center",
    minHeight: "20px",
  },
  hint: {
    fontSize: "12px",
    color: "#6b7280",
    fontStyle: "italic",
    textAlign: "center",
  },
};
