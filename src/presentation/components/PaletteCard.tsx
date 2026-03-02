import { memo, useCallback } from 'react';
import { ColorPalette } from '../../domain/entities/ColorPalette';
import { ColorInput } from './ColorInput';
import type { Color } from '../../domain/entities/Color';

interface PaletteCardProps {
  palette: ColorPalette;
  onUpdate: (palette: ColorPalette) => void;
  onDelete: (id: string) => void;
}

/**
 * PaletteCard Komponente
 * Zeigt eine einzelne Farbpalette mit Editierfunktion an
 * Memoized für Performance
 */
export const PaletteCard = memo(function PaletteCard({ palette, onUpdate, onDelete }: PaletteCardProps) {
  const handleColorChange = useCallback((
    colorType: 'primary' | 'secondary' | 'accent',
    color: Color | null
  ) => {
    if (!color) return;
    
    const updated =
      colorType === 'primary'
        ? palette.withPrimary(color)
        : colorType === 'secondary'
        ? palette.withSecondary(color)
        : palette.withAccent(color);
    
    onUpdate(updated);
  }, [palette, onUpdate]);

  const handleNameChange = useCallback((name: string) => {
    onUpdate(palette.withName(name));
  }, [palette, onUpdate]);

  const handleDelete = useCallback(() => {
    onDelete(palette.id);
  }, [onDelete, palette.id]);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow duration-300">
      {/* Farbvorschau - Große Preview */}
      <div className="flex h-32">
        <div
          className="flex-1 flex items-end justify-center pb-2"
          style={{ 
            backgroundColor: palette.primary.toHex(),
            color: palette.primary.getContrastColor()
          }}
        >
          <span className="text-xs font-medium opacity-80">Primär</span>
        </div>
        <div
          className="flex-1 flex items-end justify-center pb-2"
          style={{ 
            backgroundColor: palette.secondary.toHex(),
            color: palette.secondary.getContrastColor()
          }}
        >
          <span className="text-xs font-medium opacity-80">Sekundär</span>
        </div>
        <div
          className="flex-1 flex items-end justify-center pb-2"
          style={{ 
            backgroundColor: palette.accent.toHex(),
            color: palette.accent.getContrastColor()
          }}
        >
          <span className="text-xs font-medium opacity-80">Akzent</span>
        </div>
      </div>

      {/* Bearbeitungsbereich */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <input
            type="text"
            defaultValue={palette.name}
            onBlur={(e) => handleNameChange(e.target.value)}
            placeholder="Paletten-Name"
            className="text-lg font-semibold text-gray-800 bg-transparent border-b-2 border-transparent hover:border-gray-300 focus:border-blue-500 focus:outline-none px-1 -ml-1 transition-colors w-full mr-2"
          />
          <button
            onClick={handleDelete}
            className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50 transition-colors flex-shrink-0"
            title="Palette löschen"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        {/* Farbeingaben */}
        <div className="space-y-3">
          <ColorInput
            label="Primärfarbe"
            color={palette.primary}
            onChange={(color) => handleColorChange('primary', color)}
          />
          <ColorInput
            label="Sekundärfarbe"
            color={palette.secondary}
            onChange={(color) => handleColorChange('secondary', color)}
          />
          <ColorInput
            label="Akzentfarbe"
            color={palette.accent}
            onChange={(color) => handleColorChange('accent', color)}
          />
        </div>

        {/* Hex-Codes Anzeige */}
        <div className="pt-3 border-t border-gray-100">
          <div className="flex justify-between text-xs text-gray-500 font-mono">
            <span>{palette.primary.toHex()}</span>
            <span>{palette.secondary.toHex()}</span>
            <span>{palette.accent.toHex()}</span>
          </div>
        </div>
      </div>
    </div>
  );
});