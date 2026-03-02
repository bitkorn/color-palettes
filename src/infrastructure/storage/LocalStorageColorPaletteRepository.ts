import { ColorPalette, type ColorPaletteJSON } from '../../domain/entities/ColorPalette';
import type { IColorPaletteRepository } from '../../domain/repositories/IColorPaletteRepository';

const STORAGE_KEY = 'farbpalette-app:palettes';

/**
 * LocalStorage-Implementierung des ColorPalette Repository
 * Persistiert Daten im Browser LocalStorage
 */
export class LocalStorageColorPaletteRepository implements IColorPaletteRepository {
  findAll(): ColorPalette[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return [];
      }
      const parsed = JSON.parse(data) as ColorPaletteJSON[];
      return parsed.map(item => ColorPalette.fromJSON(item));
    } catch (error) {
      console.error('Fehler beim Laden der Paletten:', error);
      return [];
    }
  }

  findById(id: string): ColorPalette | undefined {
    return this.findAll().find(p => p.id === id);
  }

  save(palette: ColorPalette): void {
    try {
      const all = this.findAll();
      const existingIndex = all.findIndex(p => p.id === palette.id);
      
      if (existingIndex >= 0) {
        all[existingIndex] = palette;
      } else {
        all.push(palette);
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all.map(p => p.toJSON())));
    } catch (error) {
      console.error('Fehler beim Speichern der Palette:', error);
    }
  }

  delete(id: string): void {
    try {
      const all = this.findAll().filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all.map(p => p.toJSON())));
    } catch (error) {
      console.error('Fehler beim Löschen der Palette:', error);
    }
  }

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Fehler beim Löschen aller Paletten:', error);
    }
  }
}