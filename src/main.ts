import { createApp } from 'vue';
import App from './App.vue';
import { Scene } from './lib/engine';
import GameoverScene from './scenes/gameover/GameoverScene.vue';
import './style.css';

// Scene.go(TitleScene);
Scene.go(GameoverScene);

createApp(App).mount('#app');
