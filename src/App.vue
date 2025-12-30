<script setup lang="ts">
import SceneView from './SceneView.vue';
</script>

<template>
  <SceneView />
</template>

<style>
html,
body,
#app {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  background-color: moccasin;
}

* {
  user-select: none;
}
</style>
