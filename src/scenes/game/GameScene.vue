<script setup lang="ts">
import { useGameState } from '@/lib/game';
import BoardGrid from './components/BoardGrid.vue';

const { initialize } = useGameState();

initialize();
</script>

<template>
  <BoardGrid :class="$style['board-grid']" />
</template>

<style module>
.board-grid {
  margin: 4px;
}
</style>
