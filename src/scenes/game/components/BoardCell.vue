<script setup lang="ts">
import { useCellState, type BoardPosition } from '@/lib/game';

import BoardCellClickableArea from './BoardCellClickableArea.vue';
import BoardCellHighlight from './BoardCellHighlight.vue';
import GamePiece from './GamePiece.vue';

const props = defineProps<{
  pos: BoardPosition;
}>();

const { piece, highlighted, clickable } = useCellState(props.pos);

const log = () => console.log('cell clicked', props.pos);
</script>

<template>
  <div :class="$style['board-cell']">
    <BoardCellHighlight v-if="highlighted" />
    <GamePiece v-if="piece" :piece="piece" />
    <BoardCellClickableArea :clickable @click="log" />
  </div>
</template>

<style module>
.board-cell {
  position: relative;
  background-color: bisque;
}
</style>
