import { createApp } from 'vue';
import App from './App.vue';
import { Scene } from './lib/engine';
// import TitleScene from './scenes/title/TitleScene.vue';
import GameScene from './scenes/game/GameScene.vue';
import './style.css';

// Scene.go(TitleScene);
Scene.go(GameScene);

createApp(App).mount('#app');
