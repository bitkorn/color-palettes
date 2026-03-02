import { ColorPalette } from '../../domain/entities/ColorPalette';
import type { IColorPaletteRepository } from '../../domain/repositories/IColorPaletteRepository';

/**
 * State der Paletten-Verwaltung
 */
export interface PaletteState {
  palettes: ColorPalette[];
  selectedPaletteId: string | null;
  isLoading: boolean;
}

/**
 * Initialer State
 */
export const initialPaletteState: PaletteState = {
  palettes: [],
  selectedPaletteId: null,
  isLoading: false,
};

/**
 * Actions für den Reducer
 */
export type PaletteAction =
  | { type: 'LOAD_PALETTES'; payload: ColorPalette[] }
  | { type: 'ADD_PALETTE'; payload: ColorPalette }
  | { type: 'UPDATE_PALETTE'; payload: ColorPalette }
  | { type: 'DELETE_PALETTE'; payload: string }
  | { type: 'SELECT_PALETTE'; payload: string | null };

/**
 * Context Value Interface
 */
export interface PaletteContextValue {
  state: PaletteState;
  dispatch: React.Dispatch<PaletteAction>;
  repository: IColorPaletteRepository;
}