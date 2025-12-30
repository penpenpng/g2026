<script setup lang="ts">
import { getPieceImage, type GamePiece } from '@/lib/game';
import { computed } from 'vue';

const props = defineProps<{ piece: GamePiece }>();

const src = computed(() => getPieceImage(props.piece.kind));
</script>

<template>
  <div class="piece-container">
    <div class="piece-bg">
      <span v-if="!props.piece.promoted || !src" class="piece-char">
        {{ piece.promoted ? '馬' : '角' }}
      </span>
      <img v-else class="piece-img" :src />
    </div>
  </div>
</template>

<style scoped>
.piece-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.piece-bg {
  --size: 85%;

  width: var(--size);
  height: var(--size);
  background-color: lightgray;
  border-radius: 8%;
}

.piece-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  aspect-ratio: 1 / 1;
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
