<script setup lang="ts">
import { getPieceImage, type GamePiece } from '@/lib/game';
import { computed, ref, watch } from 'vue';

const props = defineProps<{ piece: GamePiece }>();

const src = computed(() => getPieceImage(props.piece.kind));
const isFlipping = ref(false);

watch(
  () => props.piece.promoted,
  () => {
    isFlipping.value = true;
    setTimeout(() => {
      isFlipping.value = false;
    }, 600);
  },
);
</script>

<template>
  <div class="piece-container">
    <div class="piece-bg" :class="{ flipping: isFlipping }">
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
  animation: pieceAppear 0.3s ease;
}

@keyframes pieceAppear {
  0% {
    transform: scale(0) rotate(-180deg);
    opacity: 0;
  }
  60% {
    transform: scale(1.1) rotate(10deg);
  }
  100% {
    transform: scale(1) rotate(0);
    opacity: 1;
  }
}

.piece-bg {
  --size: 85%;

  width: var(--size);
  height: var(--size);
  background: linear-gradient(145deg, #f5f5f5, #d9d9d9);
  border-radius: 8%;
  box-shadow:
    0 2px 4px rgba(0, 0, 0, 0.2),
    inset 0 1px 2px rgba(255, 255, 255, 0.5),
    inset 0 -1px 2px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  transform-style: preserve-3d;
}

.piece-bg.flipping {
  animation: flipPiece 0.6s ease-in-out;
}

@keyframes flipPiece {
  0% {
    transform: rotateY(0deg);
  }
  50% {
    transform: rotateY(90deg);
  }
  100% {
    transform: rotateY(180deg) rotateY(-180deg);
  }
}

.piece-bg:hover {
  transform: translateY(-2px);
  box-shadow:
    0 4px 8px rgba(0, 0, 0, 0.3),
    inset 0 1px 2px rgba(255, 255, 255, 0.5),
    inset 0 -1px 2px rgba(0, 0, 0, 0.1);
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
  color: #2d3748;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.8);
}
</style>
