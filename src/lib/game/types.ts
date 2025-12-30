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
  id: number;
  promoted: boolean;
};

export type BoardPosition = [x: number, y: number];

export type InteractionMode = GameOperationState['mode'];

export type GameOperationState =
  | {
      mode: 'pick-piece';
    }
  | {
      mode: 'move-piece';
      from: BoardPosition;
      dests: BoardPosition[];
    };
