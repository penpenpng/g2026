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
  background-color: #4caf50;
  color: white;
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 5px;
  cursor: pointer;
  width: 16rem;
}

button:hover {
  background-color: #45a049;
}

button:active {
  background-color: #3e8e41;
}
</style>
