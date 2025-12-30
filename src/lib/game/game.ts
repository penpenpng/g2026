import { computed, ref } from 'vue';
import { getPieceImage } from './assets';
import type { BoardPosition, GameOperationState, GamePiece } from './types';
import { useGameBoard } from './use-game-board';

const operation = ref<GameOperationState>({ mode: 'pick-piece' });

export const useGameState = () => {
  const { initialize } = useGameBoard();

  return {
    initialize: () => {
      initialize();
    },
  };
};

export const useCellState = (pos: BoardPosition) => {
  const { getPiece } = useGameBoard();

  const piece = computed<GamePiece | null>(() => {
    return getPiece(pos);
  });

  const img = computed(() => {
    if (!piece.value) {
      return null;
    }
    return getPieceImage(piece.value.kind);
  });

  const clickable = computed(() => {
    if (operation.value.mode === 'pick-piece') {
      return piece.value !== null;
    } else if (operation.value.mode === 'move-piece') {
      return canMoveTo(operation.value.from, pos);
    } else {
      return false;
    }
  });

  const highlighted = computed(
    () => operation.value.mode === 'move-piece' && clickable.value,
  );

  return {
    piece,
    img,
    clickable,
    highlighted,
  };
};

function canMoveTo(from: BoardPosition, to: BoardPosition): boolean {
  return true;
}
