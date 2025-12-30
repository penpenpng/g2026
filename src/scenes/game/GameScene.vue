<script setup lang="ts">
import { useGame } from '@/lib/game';
import BoardGrid from './components/BoardGrid.vue';

const { initialize, cancelMove, pieces } = useGame();

initialize();
</script>

<template>
  <div :class="$style['scene-container']" @click="cancelMove">
    <BoardGrid :class="$style['board-grid']" />
    <div>pieces: {{ pieces }}</div>
  </div>
</template>

<style module>
.scene-container {
  width: 100%;
  height: 100%;
}

.board-grid {
  margin: 4px;
}
</style>
