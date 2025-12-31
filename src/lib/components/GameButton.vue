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

<style scoped>
button {
  appearance: none;
  border: none;
  background-color: #a0632f;
  color: white;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 5px;
  cursor: pointer;
  width: 16rem;
  transition: all 0.3s ease;
}

button:hover {
  opacity: 0.85;
}

button:active {
  opacity: 0.7;
}
</style>
