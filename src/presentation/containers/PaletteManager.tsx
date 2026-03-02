import { useCallback } from 'react';
import { ColorPalette } from '../../domain/entities/ColorPalette';
import { Color } from '../../domain/entities/Color';
import { PaletteCard } from '../components/PaletteCard';
import { usePaletteContext } from '../context/PaletteContext';

/**
 * PaletteManager Container
 * Verwaltet die Anzeige und Erstellung von Farbpaletten
 * Callbacks sind memoized für bessere Performance
 */
export function PaletteManager() {
  const { state, dispatch, repository } = usePaletteContext();

  const handleAddPalette = useCallback(() => {
    const newPalette = new ColorPalette(
      crypto.randomUUID(),
      'Neue Palette',
      Color.fromValidHex('#3B82F6'),
      Color.fromValidHex('#10B981'),
      Color.fromValidHex('#F59E0B')
    );
    dispatch({ type: 'ADD_PALETTE', payload: newPalette });
    repository.save(newPalette);
  }, [dispatch, repository]);

  const handleUpdatePalette = useCallback((palette: ColorPalette) => {
    dispatch({ type: 'UPDATE_PALETTE', payload: palette });
    repository.save(palette);
  }, [dispatch, repository]);

  const handleDeletePalette = useCallback((id: string) => {
    dispatch({ type: 'DELETE_PALETTE', payload: id });
    repository.delete(id);
  }, [dispatch, repository]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Farbpalette Manager
              </h1>
              <p className="mt-1 text-gray-600">
                Erstelle und vergleiche Corporate Design Farbpaletten
              </p>
            </div>
            <button
              onClick={handleAddPalette}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-sm"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Neue Palette
            </button>
          </div>
        </div>
      </header>

      {/* Hauptbereich */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {state.palettes.length === 0 ? (
          <div className="text-center py-16">
            <div className="mx-auto h-24 w-24 text-gray-300 mb-4">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Noch keine Paletten
            </h3>
            <p className="text-gray-500 mb-6">
              Erstelle deine erste Farbpalette, um zu beginnen.
            </p>
            <button
              onClick={handleAddPalette}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Erste Palette erstellen
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {state.palettes.map((palette) => (
              <PaletteCard
                key={palette.id}
                palette={palette}
                onUpdate={handleUpdatePalette}
                onDelete={handleDeletePalette}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-sm text-gray-500">
            {state.palettes.length} {state.palettes.length === 1 ? 'Palette' : 'Paletten'} gespeichert
          </p>
        </div>
      </footer>
    </div>
  );
}