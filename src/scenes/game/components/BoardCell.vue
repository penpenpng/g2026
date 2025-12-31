<script setup lang="ts">
import { useCellState, type BoardPosition } from '@/lib/game';

import BoardCellClickableArea from './BoardCellClickableArea.vue';
import BoardCellHighlight from './BoardCellHighlight.vue';
import GamePiece from './GamePiece.vue';

const props = defineProps<{
  pos: BoardPosition;
}>();

const { piece, highlighted, clickable, onClick } = useCellState(props.pos);
</script>

<template>
  <div :class="$style['board-cell']">
    <BoardCellHighlight v-if="highlighted" />
    <GamePiece v-if="piece" :piece="piece" />
    <BoardCellClickableArea :clickable @click="onClick" />
  </div>
</template>

<style module>
.board-cell {
  position: relative;
  background: linear-gradient(135deg, #f4e4c1 0%, #e8d4a8 100%);
  transition: all 0.2s ease;
}

.board-cell:hover {
  filter: brightness(1.05);
}
</style>
