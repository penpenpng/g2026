<script setup lang="ts">
import { useCellState, type BoardPosition } from '@/lib/game';

import BoardCellHighlight from './BoardCellHighlight.vue';
import GamePiece from './GamePiece.vue';

const props = defineProps<{
  pos: BoardPosition;
}>();

const { piece, highlighted } = useCellState(props.pos);
</script>

<template>
  <div class="board-cell">
    <BoardCellHighlight v-if="highlighted" />
    <GamePiece v-if="piece" :piece="piece" />
  </div>
</template>

<style scoped>
.board-cell {
  position: relative;
}
</style>
