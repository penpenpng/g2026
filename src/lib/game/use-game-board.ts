import { ref } from 'vue';
import type { BoardPosition, GamePiece, PieceKind } from './types';

const board = ref<Record<string, GamePiece>>({});

export const useGameBoard = () => {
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
    getPiece: (pos: BoardPosition): GamePiece | null => {
      return board.value[encode(pos)] || null;
    },
  };
};

function encode([x, y]: BoardPosition): string {
  return `${x},${y}`;
}

function createDeck(): GamePiece[] {
  const deck: GamePiece[] = [];

  for (const kind of PIECE_KINDS) {
    deck.push({ kind, promoted: false });
    deck.push({ kind, promoted: false });
  }

  shuffle(deck);

  return deck;
}

function shuffle<T>(array: T[]): void {
  array.sort(() => Math.random() - 0.5);
}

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
