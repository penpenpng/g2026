<script setup lang="ts">
import { GameButton } from '@/lib/components';
import { clipboardAvailable, copyText, Scene } from '@/lib/engine';
import { useGame } from '@/lib/game';
import { getElapsedTimeText, getMoveText } from '@/lib/game/text';
import GameScene from '../game/GameScene.vue';
import TitleScene from '../title/TitleScene.vue';

const { getResult } = useGame();
const { history, timeElapsed } = getResult();

const elapsedTimeText = getElapsedTimeText(timeElapsed);

const movesText = (() => {
  return `${history.length}手`;
})();

const shortResultText = (() => {
  return `${getMoveText(history[history.length - 1])}まで、${history.length}手で先手の勝ち`;
})();

const shareResultText = (() => {
  return `あけましておめでとう！馬将棋衰弱を${elapsedTimeText}(${movesText})でクリアしたよ！\n${location.href}`;
})();

const historyText = (() => {
  return history.map(getMoveText).join(',');
})();
</script>

<template>
  <div :class="$style['scene-container']">
    <h1 :class="$style['title']">🐎謹賀新年🐎</h1>

    <span :class="$style['short-result']">{{ shortResultText }}</span>

    <div :class="$style['table']">
      <div :class="$style['table-header']">手数</div>
      <div :class="$style['table-value']">{{ movesText }}</div>

      <div :class="$style['table-header']">時間</div>
      <div :class="$style['table-value']">{{ elapsedTimeText }}</div>
    </div>

    <GameButton @click="Scene.go(GameScene)">リトライ</GameButton>
    <GameButton v-if="clipboardAvailable" @click="copyText(shareResultText)">
      結果をコピー
    </GameButton>
    <GameButton v-if="clipboardAvailable" @click="copyText(historyText)">
      棋譜をコピー
    </GameButton>
    <GameButton @click="Scene.go(TitleScene)">タイトルに戻る</GameButton>
  </div>
</template>

<style module>
.scene-container {
  display: flex;
  height: 100%;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
  justify-content: center;
}

.title {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
  animation: celebration 1s ease-in-out;
}

@keyframes celebration {
  0% {
    transform: scale(0) rotate(-180deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.2) rotate(10deg);
  }
  100% {
    transform: scale(1) rotate(0);
    opacity: 1;
  }
}

.short-result {
  margin-bottom: 1rem;
  font-size: 1.1rem;
  color: #4a5568;
  font-weight: 500;
  text-align: center;
  padding: 0 1rem;
}

.table {
  display: grid;
  grid-template-columns: auto auto;
  gap: 0.5rem 1rem;
  margin-bottom: 1rem;
  padding: 1rem 1.5rem;
  background: rgba(184, 115, 51, 0.1);
  border-radius: 12px;
  border: 2px solid rgba(184, 115, 51, 0.2);
}

.table-header {
  font-size: 1rem;
  font-weight: bold;
  text-align: right;
  color: #5a3a2a;
}

.table-value {
  text-align: left;
  color: #2d3748;
  font-weight: 600;
}
</style>
