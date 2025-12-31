import { createApp } from 'vue';
import App from './App.vue';
import { Scene } from './lib/engine';
import TitleScene from './scenes/title/TitleScene.vue';
import './style.css';

Scene.go(TitleScene);

createApp(App).mount('#app');
