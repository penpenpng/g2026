<script setup lang="ts">
import BoardCell from './BoardCell.vue';
</script>

<template>
  <div class="board-grid">
    <BoardCell
      v-for="idx in 9 * 9"
      :key="idx"
      :x="(idx - 1) % 9"
      :y="Math.floor((idx - 1) / 9)"
    />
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
