<script setup lang="ts">
defineProps<{
  clickable: boolean;
}>();

defineEmits<{
  (e: 'click'): void;
}>();
</script>

<template>
  <div v-if="clickable" :class="$style['clickable-area-anchor']">
    <div :class="$style['clickable-area']" @click.stop="$emit('click')"></div>
  </div>
</template>

<style module>
.clickable-area-anchor {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.clickable-area {
  --scale-ratio: 110%;

  width: var(--scale-ratio);
  min-width: var(--scale-ratio);
  height: var(--scale-ratio);
  cursor: pointer;
}
</style>
