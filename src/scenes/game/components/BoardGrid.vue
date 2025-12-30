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
  padding: 2px;
  background-color: darkgray;
}

.board-grid {
  margin: 0.25rem;
  display: grid;
  grid-template-columns: repeat(9, 1fr);
  grid-template-rows: repeat(9, 1fr);
  gap: 2px;
  aspect-ratio: 1 / 1;
}
</style>
