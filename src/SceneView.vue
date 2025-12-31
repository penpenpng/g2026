<script setup lang="ts">
import { Scene } from './lib/engine';
</script>

<template>
  <div :class="$style.scene">
    <component :is="Scene.Component.value" />
  </div>
</template>

<style module>
.scene {
  --scene-h-ratio: 20;
  --scene-w-ratio: 9;
  --margin: 0.25rem;

  --safe-screen-width: calc(
    100vw - var(--safe-area-inset-left) - var(--safe-area-inset-right) -
      var(--margin) * 2
  );
  --safe-screen-height: calc(
    100vh - var(--safe-area-inset-top) - var(--safe-area-inset-bottom) -
      var(--margin) * 2
  );

  aspect-ratio: var(--scene-w-ratio) / var(--scene-h-ratio);
  height: 100%;

  background-color: #ffffff;
  overflow: hidden;
}
</style>
