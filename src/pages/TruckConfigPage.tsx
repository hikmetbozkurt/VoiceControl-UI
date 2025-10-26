import React from "react";
import { useVoice } from "../voice/VoiceProvider";
import { VoiceMicButton } from "../components/VoiceMicButton";
import { TruckConfigField } from "../voice/commands/command-map";

/**
 * Main truck configuration page with dropdowns and voice control
 */
export const TruckConfigPage: React.FC = () => {
  const {
    hasConsent,
    grantConsent,
    micPermissionDenied,
    lastHeardPhrase,
    lastAppliedAction,
    config,
    updateConfig,
  } = useVoice();

  const handleDropdownChange = (field: TruckConfigField, value: string) => {
    updateConfig(field, value);
  };

  if (!hasConsent) {
    return <ConsentScreen onConsent={grantConsent} />;
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h1 style={styles.title}>Truck Configuration (Voice-Ready)</h1>
        <p style={styles.subtitle}>
          Configure your truck using voice commands or manual selection
        </p>
      </header>

      {/* Voice Control Section */}
      <div style={styles.voiceSection}>
        <VoiceMicButton />

        {/* Microphone Permission Denied Warning */}
        {micPermissionDenied && (
          <div style={styles.warning} role="alert">
            ⚠️ Microphone access denied. Please use manual controls.
          </div>
        )}

        {/* Live Feedback */}
        <div style={styles.feedbackSection}>
          {lastHeardPhrase && (
            <div style={styles.feedback} aria-live="polite">
              <strong>Last heard:</strong> "{lastHeardPhrase}"
            </div>
          )}

          {lastAppliedAction && (
            <div style={styles.actionFeedback} aria-live="polite">
              ✅ {lastAppliedAction}
            </div>
          )}
        </div>
      </div>

      {/* Configuration Dropdowns */}
      <div style={styles.configSection}>
        <h2 style={styles.sectionTitle}>Configuration Options</h2>

        <div style={styles.dropdownGrid}>
          <DropdownField
            label="Cab Type"
            value={config.cabType}
            onChange={(value) => handleDropdownChange("cabType", value)}
            options={[
              { value: "day-cab", label: "Day Cab" },
              { value: "sleeper-mid", label: "Sleeper (Mid-Roof)" },
              { value: "sleeper-high", label: "Sleeper (High-Roof)" },
            ]}
          />

          <DropdownField
            label="Axle Configuration"
            value={config.axleConfig}
            onChange={(value) => handleDropdownChange("axleConfig", value)}
            options={[
              { value: "4x2", label: "4×2" },
              { value: "6x2", label: "6×2" },
              { value: "6x4", label: "6×4" },
              { value: "8x4", label: "8×4" },
            ]}
          />

          <DropdownField
            label="Engine Power"
            value={config.enginePower}
            onChange={(value) => handleDropdownChange("enginePower", value)}
            options={[
              { value: "320", label: "320 HP" },
              { value: "380", label: "380 HP" },
              { value: "420", label: "420 HP" },
              { value: "500", label: "500 HP" },
            ]}
          />

          <DropdownField
            label="Transmission"
            value={config.transmission}
            onChange={(value) => handleDropdownChange("transmission", value)}
            options={[
              { value: "manual-12", label: "Manual (12-speed)" },
              { value: "amt-12", label: "AMT (12-speed)" },
              { value: "auto-allison", label: "Automatic (Allison)" },
            ]}
          />

          <DropdownField
            label="Wheelbase"
            value={config.wheelbase}
            onChange={(value) => handleDropdownChange("wheelbase", value)}
            options={[
              { value: "3.2", label: "3.2 m" },
              { value: "3.6", label: "3.6 m" },
              { value: "3.9", label: "3.9 m" },
              { value: "4.2", label: "4.2 m" },
            ]}
          />

          <DropdownField
            label="Color"
            value={config.color}
            onChange={(value) => handleDropdownChange("color", value)}
            options={[
              { value: "arctic-white", label: "Arctic White" },
              { value: "graphite-gray", label: "Graphite Gray" },
              { value: "fire-red", label: "Fire Red" },
              { value: "deep-blue", label: "Deep Blue" },
            ]}
          />
        </div>
      </div>

      {/* JSON Preview */}
      <div style={styles.jsonSection}>
        <h2 style={styles.sectionTitle}>Configuration JSON</h2>
        <pre style={styles.jsonPreview}>{JSON.stringify(config, null, 2)}</pre>
      </div>
    </div>
  );
};

// Consent Screen Component
const ConsentScreen: React.FC<{ onConsent: () => void }> = ({ onConsent }) => {
  return (
    <div style={styles.consentContainer}>
      <div style={styles.consentBox}>
        <h1 style={styles.consentTitle}>Voice Control Privacy Notice</h1>

        <div style={styles.consentContent}>
          <p style={styles.consentText}>
            Your voice is processed locally on your device using WebAssembly. No
            audio or data is sent to any external service.
          </p>

          <ul style={styles.consentList}>
            <li>✅ All speech recognition runs in your browser</li>
            <li>✅ No cloud APIs or external requests</li>
            <li>✅ Your audio never leaves your device</li>
            <li>✅ Complete privacy and offline capability</li>
          </ul>
        </div>

        <button onClick={onConsent} style={styles.consentButton}>
          Enable Voice Control
        </button>
      </div>
    </div>
  );
};

// Dropdown Field Component
interface DropdownFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}

const DropdownField: React.FC<DropdownFieldProps> = ({
  label,
  value,
  onChange,
  options,
}) => {
  return (
    <div style={styles.dropdownContainer}>
      <label style={styles.dropdownLabel}>{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={styles.dropdown}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// Styles
const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  header: {
    textAlign: "center",
    marginBottom: "30px",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#111827",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#6b7280",
  },
  voiceSection: {
    backgroundColor: "#f3f4f6",
    borderRadius: "12px",
    padding: "20px",
    marginBottom: "30px",
  },
  warning: {
    backgroundColor: "#fef3c7",
    border: "2px solid #fbbf24",
    borderRadius: "8px",
    padding: "12px",
    textAlign: "center",
    color: "#92400e",
    fontWeight: "600",
    marginTop: "12px",
  },
  feedbackSection: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginTop: "16px",
  },
  feedback: {
    backgroundColor: "#e5e7eb",
    borderRadius: "8px",
    padding: "12px",
    fontSize: "14px",
    color: "#374151",
  },
  actionFeedback: {
    backgroundColor: "#d1fae5",
    border: "2px solid #10b981",
    borderRadius: "8px",
    padding: "12px",
    fontSize: "14px",
    color: "#065f46",
    fontWeight: "600",
  },
  configSection: {
    marginBottom: "30px",
  },
  sectionTitle: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#111827",
    marginBottom: "20px",
  },
  dropdownGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  dropdownContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  dropdownLabel: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#374151",
  },
  dropdown: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "2px solid #d1d5db",
    backgroundColor: "white",
    cursor: "pointer",
  },
  jsonSection: {
    marginTop: "30px",
  },
  jsonPreview: {
    backgroundColor: "#1f2937",
    color: "#10b981",
    padding: "20px",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "monospace",
    overflow: "auto",
  },
  consentContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "100vh",
    backgroundColor: "#f9fafb",
    padding: "20px",
  },
  consentBox: {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "40px",
    maxWidth: "600px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
  },
  consentTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#111827",
    marginBottom: "20px",
    textAlign: "center",
  },
  consentContent: {
    marginBottom: "30px",
  },
  consentText: {
    fontSize: "16px",
    color: "#374151",
    lineHeight: "1.6",
    marginBottom: "20px",
  },
  consentList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  consentButton: {
    width: "100%",
    padding: "16px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "white",
    backgroundColor: "#3b82f6",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
