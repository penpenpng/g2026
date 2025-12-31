<script setup lang="ts">
import GameButton from '@/lib/components/GameButton.vue';
import { Scene } from '@/lib/engine';
import GameScene from '../game/GameScene.vue';
</script>

<template>
  <GameButton @click="Scene.go(GameScene)">スタート</GameButton>
</template>
