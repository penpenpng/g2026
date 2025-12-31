import type { PieceMove } from './types';

export const getPieceText = (piece: PieceMove['piece']) => {
  if (!piece.promoted) {
    return '角';
  }

  switch (piece.kind) {
    case 'house':
      return '馬';
    case 'tsuchinoko':
      return '蛇';
    case 'big-foot':
      return '足';
    case 'chupacabra':
      return 'チ';
    case 'jersey-devil':
      return 'ジ';
    case 'moth-man':
      return '蛾';
    case 'sky-fish':
      return '魚';
    case 'wasabi':
      return '蕪';
    case 'sea-horse':
      return '竜';
    default:
      return '角';
  }
};

export const getMoveText = ({ piece, to: [x, y] }: PieceMove) => {
  // FIXME: 成の表示
  return `${getPieceText(piece)}${9 - x}${y + 1}`;
};

export const getElapsedTimeText = (timeElapsed: number) => {
  const seconds = Math.floor(timeElapsed / 1000);
  const millis = timeElapsed % 1000;
  return `${seconds}.${millis.toString().padStart(3, '0')}秒`;
};
