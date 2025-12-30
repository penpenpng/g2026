import { createApp } from 'vue';
import App from './App.vue';
import { Scene } from './lib/engine';
import GameScene from './scenes/game/GameScene.vue';
import './style.css';

Scene.go(GameScene);

createApp(App).mount('#app');
