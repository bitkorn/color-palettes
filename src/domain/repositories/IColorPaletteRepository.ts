import { ColorPalette } from '../entities/ColorPalette';

/**
 * Repository Interface für ColorPalette
 * Definiert den Vertrag für alle Speicher-Implementierungen
 */
export interface IColorPaletteRepository {
  /**
   * Lädt alle Paletten
   */
  findAll(): ColorPalette[];

  /**
   * Findet eine Palette anhand ihrer ID
   */
  findById(id: string): ColorPalette | undefined;

  /**
   * Speichert eine Palette (erstellt oder aktualisiert)
   */
  save(palette: ColorPalette): void;

  /**
   * Löscht eine Palette
   */
  delete(id: string): void;

  /**
   * Löscht alle Paletten
   */
  clear(): void;
}