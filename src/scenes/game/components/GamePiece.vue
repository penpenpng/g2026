<script setup lang="ts">
import type { GamePiece } from '@/lib/game';

defineProps<{ piece: GamePiece }>();
</script>

<template>
  <div class="piece-bg">
    <span v-if="!piece.promoted || !piece.img" class="piece-char">
      {{ piece.promoted ? '馬' : '角' }}
    </span>
    <img v-else class="piece-img" :src="piece.img" />
  </div>
</template>

<style scoped>
.piece-bg {
  width: 100%;
  height: 100%;
  background-color: lightgray;
  border-radius: 8%;
}

.piece-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.piece-char {
  font-size: 1.5rem;
  font-weight: bold;
  line-height: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
}
</style>
