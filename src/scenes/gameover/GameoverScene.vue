<script setup lang="ts">
import GameButton from '@/lib/components/GameButton.vue';
import { clipboardAvailable, copyText, Scene } from '@/lib/engine';
import { useGame, type PieceMove } from '@/lib/game';
import GameScene from '../game/GameScene.vue';
import TitleScene from '../title/TitleScene.vue';

const { getResult } = useGame();
const { history, timeElapsed } = getResult();

const getPieceText = (piece: PieceMove['piece']) => {
  if (!piece.promoted) {
    return '角';
  }

  switch (piece.kind) {
    case 'house':
      return '馬';
    case 'tsuchinoko':
      return '蛇';
    case 'big-foot':
      return '足';
    case 'chupacabra':
      return 'チ';
    case 'jersey-devil':
      return 'ジ';
    case 'moth-man':
      return '蛾';
    case 'sky-fish':
      return '魚';
    case 'wasabi':
      return '蕪';
    case 'sea-horse':
      return '竜';
    default:
      return '角';
  }
};

const getMoveText = ({ piece, to: [x, y] }: PieceMove) => {
  return `${getPieceText(piece)}${9 - x}${y + 1}`;
};

const elapsedTimeText = (() => {
  const seconds = Math.floor(timeElapsed / 1000);
  const millis = timeElapsed % 1000;
  return `${seconds}.${millis.toString().padStart(3, '0')}秒`;
})();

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

    <div :class="$style['result-table']">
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
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
}

.title {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.short-result {
  margin-bottom: 1rem;
}

.result-table {
  display: grid;
  grid-template-columns: auto auto;

  gap: 0.5rem 1rem;
  margin-bottom: 1rem;
}

.table-header {
  font-size: 1rem;
  font-weight: bold;
  text-align: right;
}

.table-value {
  text-align: left;
}
</style>
