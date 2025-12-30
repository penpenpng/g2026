import { computed } from 'vue';
import { getPieceImage } from './assets';
import type { CellPosition, GamePiece } from './types';

export const useGameState = () => {
  return {};
};

export const useCellState = (position: CellPosition) => {
  return {
    piece: computed<GamePiece | null>(() => {
      const kind = 'house';
      return { kind, promoted: false, img: getPieceImage(kind) };
    }),
  };
};
