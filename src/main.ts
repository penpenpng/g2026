import { createApp } from 'vue';
import App from './App.vue';
import { Scene } from './lib/engine';
import { loadAudioAssets } from './lib/game';
import TitleScene from './scenes/title/TitleScene.vue';
import './style.css';

Scene.go(TitleScene);

loadAudioAssets();

createApp(App).mount('#app');
