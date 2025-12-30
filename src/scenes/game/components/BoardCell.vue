<script setup lang="ts">
import { useCellState, type CellPosition } from '@/lib/game';

const props = defineProps<{
  pos: CellPosition;
}>();

const { piece } = useCellState(props.pos);
</script>

<template>
  <div>{{ piece.kind[0] }}</div>
</template>
