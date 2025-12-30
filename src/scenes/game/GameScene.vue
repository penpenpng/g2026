<script setup lang="ts">
import { useGame } from '@/lib/game';
import BoardGrid from './components/BoardGrid.vue';

const { initialize } = useGame();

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
