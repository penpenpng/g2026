import GameoverScene from '@/scenes/gameover/GameoverScene.vue';
import { computed, readonly, ref } from 'vue';
import { Audio, Scene } from '../engine';
import { getPieceImage } from './assets';
import type {
  BoardPosition,
  GameOperationState,
  GamePiece,
  GameResult,
  PieceKind,
} from './types';

const operation = ref<GameOperationState>({ mode: 'pick-piece' });
const board = ref<Record<string, GamePiece | null>>({});
const interactive = ref(true);
const promoted = ref<GamePiece | null>(null);
const pieces = ref(20);
const moves = ref<number>(0);
const timeElapsed = ref<number>(0);
let tick: ReturnType<typeof setInterval> | null = null;
const FRAME_MILLSEC = 15;
let result: GameResult = createResult();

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

const onSuccess = () => {
  pieces.value -= 2;
  Audio.play('ok');
};

const onAfterSuccess = (a: GamePiece, b: GamePiece) => {
  for (const key of Object.keys(board.value)) {
    const id = board.value[key]?.id;

    if (id === a.id || id === b.id) {
      board.value[key] = null;
    }
  }
};

const onAfterFailure = (a: GamePiece, b: GamePiece) => {
  a.promoted = false;
  b.promoted = false;
};

const onGameover = () => {
  if (tick) {
    clearInterval(tick);
    tick = null;
  }

  result = {
    ...result,
    timeElapsed: Date.now() - result.startAt,
  };

  Audio.stop('bgm');

  setTimeout(() => {
    Audio.play('strings');
  }, 500);
};

const onTick = () => {
  timeElapsed.value += FRAME_MILLSEC;
};

const judge = (a: GamePiece, b: GamePiece) => {
  interactive.value = false;

  if (a.kind === b.kind) {
    onSuccess();

    const gameover = pieces.value <= 0;

    if (gameover) {
      onGameover();
      Scene.go(GameoverScene);
      return;
    }

    setTimeout(() => {
      onAfterSuccess(a, b);
      interactive.value = true;
    }, 500);
  } else {
    setTimeout(() => {
      onAfterFailure(a, b);
      interactive.value = true;
    }, 1000);
  }
};

export const useGame = () => {
  return {
    pieces: readonly(pieces),
    moves: readonly(moves),
    timeElapsed: readonly(timeElapsed),
    initialize: () => {
      moves.value = 0;
      board.value = createBoard();
      interactive.value = true;
      operation.value = { mode: 'pick-piece' };
      promoted.value = null;
      pieces.value = 20;

      tick = setInterval(onTick, FRAME_MILLSEC);
      result = createResult();

      setTimeout(() => {
        Audio.play('bgm');
      }, 500);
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
      moves.value += 1;
      result.history.push({
        piece: { ...piece },
        to,
      });

      Audio.play('move');

      if (willPromote(piece, from, to)) {
        piece.promoted = true;

        if (promoted.value) {
          judge(piece, promoted.value);
          promoted.value = null;
        } else {
          promoted.value = piece;
        }
      }

      operation.value = { mode: 'pick-piece' };
    },
    cancelMove: () => {
      operation.value = { mode: 'pick-piece' };
    },
    getResult: () => result,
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
    if (!interactive.value) {
      return false;
    }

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

function willPromote(
  _piece: GamePiece,
  [, y1]: BoardPosition,
  [, y2]: BoardPosition,
): boolean {
  return y1 < 3 || y2 < 3;
}

function encode([x, y]: BoardPosition): string {
  return `${x},${y}`;
}

function createBoard(): Record<string, GamePiece | null> {
  const board: Record<string, GamePiece> = {};
  const deck = createDeck();

  for (let x = 0; x < 9; x++) {
    board[encode([x, 6])] = deck.pop()!;
    board[encode([x, 8])] = deck.pop()!;
  }
  board[encode([1, 7])] = deck.pop()!;
  board[encode([7, 7])] = deck.pop()!;

  return board;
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

function createResult(): GameResult {
  return {
    startAt: Date.now(),
    timeElapsed: 0,
    history: [],
  };
}
