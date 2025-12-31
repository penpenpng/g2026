<script setup lang="ts">
import { useGame } from '@/lib/game';
import { getElapsedTimeText } from '@/lib/game/text';
import BoardGrid from './components/BoardGrid.vue';

const { initialize, cancelMove, timeElapsed } = useGame();

initialize();
</script>

<template>
  <div :class="$style['scene-container']" @click="cancelMove">
    <BoardGrid :class="$style['board-grid']" />
    <div :class="$style['timer']">{{ getElapsedTimeText(timeElapsed) }}</div>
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

.timer {
  text-align: center;
  font-size: 1.2rem;
  font-weight: 600;
  color: #5a3a2a;
  padding: 0.5rem;
  background: rgba(184, 115, 51, 0.1);
  border-radius: 8px;
  margin: 0 4px;
}
</style>
