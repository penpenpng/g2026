import { computed, ref } from 'vue';
import { getPieceImage } from './assets';
import type {
  BoardPosition,
  GameOperationState,
  GamePiece,
  PieceKind,
} from './types';

const operation = ref<GameOperationState>({ mode: 'pick-piece' });
const board = ref<Record<string, GamePiece | null>>({});

export const useGame = () => {
  const getPiece = (pos: BoardPosition): GamePiece | null => {
    return board.value[encode(pos)] || null;
  };

  const getDestinations = (from: BoardPosition) => {
    const piece = getPiece(from);
    if (!piece) {
      return [];
    }

    const [x, y] = from;
    const destinations: BoardPosition[] = [];

    for (const [dx, dy] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      for (let d = 1; d < 9; d++) {
        const to: BoardPosition = [x + dx * d, y + dy * d];
        const canMove = !getPiece(to);

        if (canMove) {
          destinations.push(to);
        } else {
          break;
        }
      }
    }

    return destinations;
  };

  return {
    initialize: () => {
      const newBoard: Record<string, GamePiece> = {};
      const deck = createDeck();

      for (let x = 0; x < 9; x++) {
        newBoard[encode([x, 6])] = deck.pop()!;
        newBoard[encode([x, 8])] = deck.pop()!;
      }
      newBoard[encode([1, 7])] = deck.pop()!;
      newBoard[encode([7, 7])] = deck.pop()!;

      board.value = newBoard;
    },
    getPiece,
    pickPiece: (pos: BoardPosition) => {
      if (operation.value.mode !== 'pick-piece') {
        return;
      }

      const piece = getPiece(pos);
      if (!piece) {
        return;
      }
      operation.value = {
        mode: 'move-piece',
        from: pos,
        dests: getDestinations(pos),
      };
    },
    applyMove: (to: BoardPosition) => {
      if (operation.value.mode !== 'move-piece') {
        return;
      }

      const from = operation.value.from;
      const piece = getPiece(from);
      if (!piece) {
        return;
      }

      board.value[encode(from)] = null;
      board.value[encode(to)] = piece;

      if (willPromote(piece, to)) {
        piece.promoted = true;
      }

      operation.value = { mode: 'pick-piece' };
    },
    cancelMove: () => {
      operation.value = { mode: 'pick-piece' };
    },
  };
};

export const useCellState = (pos: BoardPosition) => {
  const { getPiece, pickPiece, applyMove } = useGame();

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
    switch (operation.value.mode) {
      case 'pick-piece':
        return piece.value !== null && !piece.value.promoted;
      case 'move-piece':
        return operation.value.dests.some(
          (dest) => encode(dest) === encode(pos),
        );
      default:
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
    onClick: () => {
      if (!clickable.value) {
        return;
      }

      switch (operation.value.mode) {
        case 'pick-piece':
          return pickPiece(pos);
        case 'move-piece':
          return applyMove(pos);
      }
    },
  };
};

const PIECE_KINDS = [
  'horse',
  'tsuchinoko',
  'big-foot',
  'sky-fish',
  'moth-man',
  'chupacabra',
  'jersey-devil',
  'wasabi',
  'sea-horse',
  'house',
] satisfies PieceKind[];

function willPromote(piece: GamePiece, [_, y]: BoardPosition): boolean {
  return y < 3;
}

function encode([x, y]: BoardPosition): string {
  return `${x},${y}`;
}

function createDeck(): GamePiece[] {
  const deck: GamePiece[] = [];
  let id = 1;

  for (const kind of PIECE_KINDS) {
    deck.push({ kind, promoted: false, id: id++ });
    deck.push({ kind, promoted: false, id: id++ });
  }

  shuffle(deck);

  return deck;
}

function shuffle<T>(array: T[]): void {
  array.sort(() => Math.random() - 0.5);
}
