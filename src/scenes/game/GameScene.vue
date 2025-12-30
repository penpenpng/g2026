<script setup lang="ts">
import { useGame } from '@/lib/game';
import BoardGrid from './components/BoardGrid.vue';

const { initialize, cancelMove } = useGame();

initialize();
</script>

<template>
  <div :class="$style['scene-container']" @click="cancelMove">
    <BoardGrid :class="$style['board-grid']" />
  </div>
</template>

<style module>
.scene-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

.board-grid {
  margin: 4px;
}
</style>
