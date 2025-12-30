<script setup lang="ts">
import { useCellState, type CellPosition } from '@/lib/game';
import GamePiece from './GamePiece.vue';

const props = defineProps<{
  pos: CellPosition;
}>();

const { piece } = useCellState(props.pos);
</script>

<template>
  <div>
    <GamePiece v-if="piece" :piece="piece" />
  </div>
</template>
