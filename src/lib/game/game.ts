import { computed, ref } from 'vue';
import { getPieceImage } from './assets';
import type { BoardPosition, GameOperationState, GamePiece } from './types';

const operation = ref<GameOperationState>({ mode: 'pick-piece' });

export const useGameState = () => {
  return {};
};

export const useCellState = ([x, y]: BoardPosition) => {
  const piece = computed<GamePiece | null>(() => {
    if (x % 2 === 0) {
      return null;
    }

    const kind = 'house';
    return { kind, promoted: false, img: getPieceImage(kind) };
  });

  const clickable = computed(() => {
    if (operation.value.mode === 'pick-piece') {
      return piece.value !== null;
    } else if (operation.value.mode === 'move-piece') {
      return canMoveTo(operation.value.from, [x, y]);
    }
  });

  const highlighted = computed(
    () => operation.value.mode === 'move-piece' && clickable.value,
  );

  return {
    piece,
    clickable,
    highlighted,
  };
};

function canMoveTo(from: BoardPosition, to: BoardPosition): boolean {
  return true;
}
