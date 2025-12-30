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
  background-color: bisque;
}
</style>
