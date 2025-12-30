<script setup lang="ts">
import { useGameState } from '@/lib/game';
import BoardGrid from './components/BoardGrid.vue';

const { initialize } = useGameState();

initialize();
</script>

<template>
  <BoardGrid />
</template>
