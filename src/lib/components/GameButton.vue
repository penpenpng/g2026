<script setup lang="ts">
defineEmits<{
  (ev: 'click'): void;
}>();

defineSlots<{
  default?: () => unknown;
}>();
</script>

<template>
  <button @click="$emit('click')"><slot /></button>
</template>
