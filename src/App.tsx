import { PaletteProvider } from './presentation/context/PaletteContext';
import { PaletteManager } from './presentation/containers/PaletteManager';

/**
 * Haupt-App Komponente
 * Wrappt die Anwendung mit dem PaletteProvider
 */
function App() {
  return (
    <PaletteProvider>
      <PaletteManager />
    </PaletteProvider>
  );
}

export default App;