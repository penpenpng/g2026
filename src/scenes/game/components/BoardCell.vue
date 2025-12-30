<script setup lang="ts">
const props = defineProps<{
  x: number;
  y: number;
}>();
</script>

<template>
  <div>{{ x }},{{ y }}</div>
</template>
