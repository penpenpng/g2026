<script setup lang="ts">
import GameButton from '@/lib/components/GameButton.vue';
import { Scene } from '@/lib/engine';
import { useGame } from '@/lib/game';
import GameScene from '../game/GameScene.vue';
import TtitleScene from '../title/TtitleScene.vue';

const { getResult } = useGame();

const { history, moves, timeElapsed } = getResult();
</script>

<template>
  <GameButton @click="Scene.go(GameScene)">リトライ</GameButton>
  <GameButton @click="Scene.go(TtitleScene)">タイトルに戻る</GameButton>
</template>
