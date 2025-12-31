<script setup lang="ts">
import GameButton from '@/lib/components/GameButton.vue';
import { Scene } from '@/lib/engine';
import GameScene from '../game/GameScene.vue';
import TtitleScene from '../title/TtitleScene.vue';
</script>

<template>
  <GameButton @click="Scene.go(GameScene)">リトライ</GameButton>
  <GameButton @click="Scene.go(TtitleScene)">タイトルに戻る</GameButton>
</template>
