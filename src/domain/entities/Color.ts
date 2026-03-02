import { Result } from '../../shared/types/Result';

export type ColorValidationError = 
  | 'EMPTY_COLOR'
  | 'INVALID_HEX_FORMAT'
  | 'INVALID_HEX_LENGTH';

/**
 * Color Value Object
 * Immutable, validiert Hex-Farbwerte
 */
export class Color {
  private constructor(private readonly hexValue: string) {}

  /**
   * Factory Method mit Validierung
   */
  static create(hex: string): Result<Color, ColorValidationError> {
    const trimmed = hex.trim();
    
    if (!trimmed) {
      return Result.err('EMPTY_COLOR');
    }

    // Normalisiere den Hex-Code
    let normalized = trimmed;
    if (!normalized.startsWith('#')) {
      normalized = '#' + normalized;
    }

    // Validiere Format (muss #XXX oder #XXXXXX sein)
    const hexRegex = /^#([A-Fa-f0-9]{3}){1,2}$/;
    if (!hexRegex.test(normalized)) {
      return Result.err('INVALID_HEX_FORMAT');
    }

    // Konvertiere 3-stellig zu 6-stellig
    if (normalized.length === 4) {
      normalized = '#' + 
        normalized[1] + normalized[1] +
        normalized[2] + normalized[2] +
        normalized[3] + normalized[3];
    }

    return Result.ok(new Color(normalized.toUpperCase()));
  }

  /**
   * Direkte Erstellung (für bereits validierte Werte)
   */
  static fromValidHex(hex: string): Color {
    return new Color(hex.toUpperCase());
  }

  toHex(): string {
    return this.hexValue;
  }

  toRgb(): { r: number; g: number; b: number } {
    const hex = this.hexValue.slice(1);
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
    };
  }

  /**
   * Berechnet die relative Helligkeit (0-255)
   * Für Kontrastberechnungen
   */
  getLuminance(): number {
    const { r, g, b } = this.toRgb();
    // Relative Luminance nach WCAG
    const [rs, gs, bs] = [r, g, b].map(c => {
      c = c / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  }

  /**
   * Gibt die beste Textfarbe (schwarz/weiß) für Kontrast zurück
   */
  getContrastColor(): '#000000' | '#FFFFFF' {
    return this.getLuminance() > 0.5 ? '#000000' : '#FFFFFF';
  }

  /**
   * Erzeugt eine hellere Variante der Farbe
   */
  lighten(percent: number): Color {
    const { r, g, b } = this.toRgb();
    const factor = 1 + percent / 100;
    const newR = Math.min(255, Math.round(r * factor));
    const newG = Math.min(255, Math.round(g * factor));
    const newB = Math.min(255, Math.round(b * factor));
    const hex = `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    return Color.fromValidHex(hex.toUpperCase());
  }

  /**
   * Erzeugt eine dunklere Variante der Farbe
   */
  darken(percent: number): Color {
    const { r, g, b } = this.toRgb();
    const factor = 1 - percent / 100;
    const newR = Math.max(0, Math.round(r * factor));
    const newG = Math.max(0, Math.round(g * factor));
    const newB = Math.max(0, Math.round(b * factor));
    const hex = `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
    return Color.fromValidHex(hex.toUpperCase());
  }

  equals(other: Color): boolean {
    return this.hexValue === other.hexValue;
  }

  toString(): string {
    return this.hexValue;
  }
}