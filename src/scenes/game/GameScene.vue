<script setup lang="ts">
import { useGame } from '@/lib/game';
import { getElapsedTimeText } from '@/lib/game/text';
import BoardGrid from './components/BoardGrid.vue';

const { initialize, cancelMove, pieces, timeElapsed } = useGame();

initialize();
</script>

<template>
  <div :class="$style['scene-container']" @click="cancelMove">
    <BoardGrid :class="$style['board-grid']" />
    <div>{{ getElapsedTimeText(timeElapsed) }}</div>
  </div>
</template>

<style module>
.scene-container {
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: stretch;
}

.board-grid {
  margin: 4px;
}
</style>
