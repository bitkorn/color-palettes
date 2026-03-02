import { Color } from './Color';

export interface ColorPaletteProps {
  id: string;
  name: string;
  primary: Color;
  secondary: Color;
  accent: Color;
}

export interface ColorPaletteJSON {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

/**
 * ColorPalette Entity
 * Repräsentiert ein komplettes Corporate Design mit 3 Farben
 */
export class ColorPalette {
  constructor(
    public readonly id: string,
    public name: string,
    public primary: Color,
    public secondary: Color,
    public accent: Color
  ) {}

  /**
   * Factory Method zum Erstellen einer neuen Palette
   */
  static create(props: ColorPaletteProps): ColorPalette {
    return new ColorPalette(
      props.id,
      props.name,
      props.primary,
      props.secondary,
      props.accent
    );
  }

  /**
   * Erzeugt eine Kopie mit geändertem Namen
   */
  withName(newName: string): ColorPalette {
    return new ColorPalette(
      this.id,
      newName,
      this.primary,
      this.secondary,
      this.accent
    );
  }

  /**
   * Erzeugt eine Kopie mit geänderter Primärfarbe
   */
  withPrimary(newPrimary: Color): ColorPalette {
    return new ColorPalette(
      this.id,
      this.name,
      newPrimary,
      this.secondary,
      this.accent
    );
  }

  /**
   * Erzeugt eine Kopie mit geänderter Sekundärfarbe
   */
  withSecondary(newSecondary: Color): ColorPalette {
    return new ColorPalette(
      this.id,
      this.name,
      this.primary,
      newSecondary,
      this.accent
    );
  }

  /**
   * Erzeugt eine Kopie mit geänderter Akzentfarbe
   */
  withAccent(newAccent: Color): ColorPalette {
    return new ColorPalette(
      this.id,
      this.name,
      this.primary,
      this.secondary,
      newAccent
    );
  }

  /**
   * Serialisiert für LocalStorage
   */
  toJSON(): ColorPaletteJSON {
    return {
      id: this.id,
      name: this.name,
      primary: this.primary.toHex(),
      secondary: this.secondary.toHex(),
      accent: this.accent.toHex(),
    };
  }

  /**
   * Deserialisiert aus LocalStorage
   */
  static fromJSON(data: ColorPaletteJSON): ColorPalette {
    return new ColorPalette(
      data.id,
      data.name,
      Color.fromValidHex(data.primary),
      Color.fromValidHex(data.secondary),
      Color.fromValidHex(data.accent)
    );
  }

  /**
   * Prüft ob alle Farben gültig sind
   */
  isValid(): boolean {
    return !!this.primary && !!this.secondary && !!this.accent;
  }
}