export type PieceKind =
  | 'horse'
  | 'tsuchinoko'
  | 'big-foot'
  | 'sky-fish'
  | 'moth-man'
  | 'chupacabra'
  | 'jersey-devil'
  | 'wasabi'
  | 'sea-horse'
  | 'house';

export type GamePiece = {
  kind: PieceKind;
  promoted: boolean;
};

export type CellPosition = [x: number, y: number];
