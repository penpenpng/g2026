<script setup lang="ts">
import { Scene } from './lib/engine';
</script>

<template>
  <div class="scene">
    <component :is="Scene.Component.value" />
  </div>
</template>

<style scoped>
.scene {
  --scene-h-ratio: 20;
  --scene-w-ratio: 9;
  --margin: 0.25rem;

  --safe-screen-width: calc(
    100vw - env(safe-area-inset-left) - env(safe-area-inset-right) -
      var(--margin) * 2
  );
  --safe-screen-height: calc(
    100vh - env(safe-area-inset-top) - env(safe-area-inset-bottom) -
      var(--margin) * 2
  );

  aspect-ratio: var(--scene-h-ratio) / var(--scene-w-ratio);
  width: min(
    var(--safe-screen-width),
    calc(
      var(--safe-screen-height) * var(--scene-w-ratio) / var(--scene-h-ratio)
    )
  );
  height: min(
    var(--safe-screen-height),
    calc(var(--safe-screen-width) * var(--scene-h-ratio) / var(--scene-w-ratio))
  );

  background-color: white;
  overflow: hidden;
}
</style>
