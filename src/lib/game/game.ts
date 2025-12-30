import { computed } from 'vue';
import type { CellPosition, GamePiece } from './types';

export const useGameState = () => {
  return {};
};

export const useCellState = (position: CellPosition) => {
  return {
    piece: computed<GamePiece>(() => {
      return { kind: 'house', promoted: false };
    }),
  };
};
