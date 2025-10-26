import { VoiceProvider } from "./voice/VoiceProvider";
import { TruckConfigPage } from "./pages/TruckConfigPage";

/**
 * Main application component
 */
function App() {
  return (
    <VoiceProvider>
      <TruckConfigPage />
    </VoiceProvider>
  );
}

export default App;
