import { createApp } from 'vue';
import App from './App.vue';
import { Scene } from './lib/engine';
import TtitleScene from './scenes/title/TtitleScene.vue';
import './style.css';

Scene.go(TtitleScene);

createApp(App).mount('#app');
