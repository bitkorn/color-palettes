import type { PaletteState, PaletteAction } from './paletteTypes';

/**
 * Reducer für Palette State Management
 * Reiner Funktion - keine Seiteneffekte
 */
export function paletteReducer(
  state: PaletteState,
  action: PaletteAction
): PaletteState {
  switch (action.type) {
    case 'LOAD_PALETTES':
      return {
        ...state,
        palettes: action.payload,
        isLoading: false,
      };

    case 'ADD_PALETTE':
      return {
        ...state,
        palettes: [...state.palettes, action.payload],
        selectedPaletteId: action.payload.id,
      };

    case 'UPDATE_PALETTE': {
      const updatedPalettes = state.palettes.map(palette =>
        palette.id === action.payload.id ? action.payload : palette
      );
      return {
        ...state,
        palettes: updatedPalettes,
      };
    }

    case 'DELETE_PALETTE':
      return {
        ...state,
        palettes: state.palettes.filter(p => p.id !== action.payload),
        selectedPaletteId:
          state.selectedPaletteId === action.payload
            ? null
            : state.selectedPaletteId,
      };

    case 'SELECT_PALETTE':
      return {
        ...state,
        selectedPaletteId: action.payload,
      };

    default:
      return state;
  }
}