<script setup lang="ts">
import { GameButton } from '@/lib/components';
import { Audio, Scene } from '@/lib/engine';
import GameScene from '../game/GameScene.vue';

const start = () => {
  Audio.play('move');
  Scene.go(GameScene);
};
</script>

<template>
  <div :class="$style['scene-container']">
    <h1 :class="$style['title']">馬将棋衰弱</h1>

    <span :class="$style['sub-title']">あそびかた</span>
    <span :class="$style['body-text']">タイトル通り。</span>

    <span :class="$style['sub-title']">クレジット</span>

    <div :class="$style['table']">
      <div :class="$style['table-header']">画像</div>
      <div :class="$style['table-value']">
        <a href="https://www.irasutoya.com/" target="_blank"> いらすとや </a>
      </div>

      <div :class="$style['table-header']">音</div>
      <div :class="$style['table-value']">
        <a href="https://on-jin.com/" target="_blank">On-Jin</a>
      </div>
    </div>

    <div :class="$style['action-buttons']">
      <GameButton @click="start">スタート</GameButton>
    </div>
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
  color: #5a3a2a;
}

.sub-title {
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 1.5rem;
  color: #5a3a2a;
}

.body-text {
  text-align: center;
  max-width: 20rem;
  margin-bottom: 1rem;
  color: #4a5568;
  line-height: 1.6;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 1rem;
}

.table {
  display: grid;
  grid-template-columns: auto auto;
  gap: 0.5rem 1rem;
  margin-bottom: 1rem;
  padding: 1rem;
  background: rgba(184, 115, 51, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(184, 115, 51, 0.1);
}

.table-header {
  font-size: 1rem;
  font-weight: bold;
  text-align: right;
  color: #5a3a2a;
}

.table-value {
  text-align: left;
  color: #4a5568;
}

.table-value a {
  color: #b87333;
  text-decoration: none;
  transition: color 0.3s ease;
}

.table-value a:hover {
  color: #5a3a2a;
  text-decoration: underline;
}
</style>
