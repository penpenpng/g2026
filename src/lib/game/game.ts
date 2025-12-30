import { computed } from 'vue';
import { getPieceImage } from './assets';
import type { BoardPosition, GamePiece } from './types';

export const useGameState = () => {
  return {};
};

export const useCellState = ([x, y]: BoardPosition) => {
  return {
    piece: computed<GamePiece | null>(() => {
      if (x % 2 === 0) {
        return null;
      }

      const kind = 'house';
      return { kind, promoted: false, img: getPieceImage(kind) };
    }),
    highlighted: computed(() => x % 2 === 0),
  };
};
