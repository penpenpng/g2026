<template>
  <div :class="$style['highlight']"></div>
</template>

<style module>
.highlight {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(184, 115, 51, 0.35);
  border-radius: 8%;
  animation: highlightPulse 1.5s ease-in-out infinite;
  box-shadow: inset 0 0 8px rgba(184, 115, 51, 0.6);
}

@keyframes highlightPulse {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 0.8;
  }
}
</style>
