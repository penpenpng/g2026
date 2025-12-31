<script setup lang="ts">
import type { BoardPosition } from '@/lib/game';
import BoardCell from './BoardCell.vue';

const toPosition = (idx: number): BoardPosition => {
  const x = (idx - 1) % 9;
  const y = Math.floor((idx - 1) / 9);
  return [x, y];
};
</script>

<template>
  <div :class="$style['board-container']">
    <div :class="$style['board-grid']">
      <BoardCell v-for="idx in 9 * 9" :key="idx" :pos="toPosition(idx)" />
    </div>
  </div>
</template>

<style module>
.board-container {
  padding: 8px;
  background-color: #7a634d;
  border-radius: 8px;
}

.board-grid {
  margin: 0.25rem;
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  grid-template-rows: repeat(9, 1fr);
  gap: 1px;
  aspect-ratio: 1 / 1;
  background-color: #3f372d;
  padding: 1px;
  border-radius: 4px;
}
</style>
