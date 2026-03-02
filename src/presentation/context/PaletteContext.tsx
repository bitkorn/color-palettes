import { createContext, useContext, useReducer, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { LocalStorageColorPaletteRepository } from '../../infrastructure/storage/LocalStorageColorPaletteRepository';
import type { IColorPaletteRepository } from '../../domain/repositories/IColorPaletteRepository';
import type { PaletteContextValue } from './paletteTypes';
import { initialPaletteState } from './paletteTypes';
import { paletteReducer } from './paletteReducer';

/**
 * Context für Palette State
 */
const PaletteContext = createContext<PaletteContextValue | undefined>(undefined);

/**
 * Props für den Provider
 */
interface PaletteProviderProps {
  children: ReactNode;
  repository?: IColorPaletteRepository;
}

/**
 * Provider Komponente
 * Initialisiert State aus Repository und hält Referenz auf Repository
 */
export function PaletteProvider({ 
  children, 
  repository: externalRepository 
}: PaletteProviderProps) {
  // Repository nur einmal erstellen
  const repositoryRef = useRef<IColorPaletteRepository | null>(null);
  if (repositoryRef.current === null) {
    repositoryRef.current = externalRepository ?? new LocalStorageColorPaletteRepository();
  }
  const repository = repositoryRef.current;

  const [state, dispatch] = useReducer(paletteReducer, initialPaletteState);

  // Lade Paletten beim Mount
  useEffect(() => {
    const palettes = repository.findAll();
    if (palettes.length > 0) {
      dispatch({ type: 'LOAD_PALETTES', payload: palettes });
    }
  }, [repository]);

  // Persistiere Änderungen
  useEffect(() => {
    if (!state.isLoading) {
      state.palettes.forEach(palette => {
        repository.save(palette);
      });
    }
  }, [state.palettes, state.isLoading, repository]);

  // Stabiles Value-Objekt
  const value = useMemo<PaletteContextValue>(() => ({
    state,
    dispatch,
    repository,
  }), [state, repository]);

  return (
    <PaletteContext.Provider value={value}>
      {children}
    </PaletteContext.Provider>
  );
}

/**
 * Hook für den Zugriff auf Palette Context
 */
export function usePaletteContext(): PaletteContextValue {
  const context = useContext(PaletteContext);
  if (context === undefined) {
    throw new Error('usePaletteContext must be used within a PaletteProvider');
  }
  return context;
}