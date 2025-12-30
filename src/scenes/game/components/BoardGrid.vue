<script setup lang="ts">
import type { CellPosition } from '@/lib/game';
import BoardCell from './BoardCell.vue';

const toPosition = (idx: number): CellPosition => {
  const x = (idx - 1) % 9;
  const y = Math.floor((idx - 1) / 9);
  return [x, y];
};
</script>

<template>
  <div class="board-grid">
    <BoardCell v-for="idx in 9 * 9" :key="idx" :pos="toPosition(idx)" />
  </div>
</template>

<style scoped>
.board-grid {
  margin: 0.25rem;
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  grid-template-rows: repeat(9, 1fr);
  gap: 4px;
  aspect-ratio: 1 / 1;
}
</style>
