import imgTsuchinoko from '@/assets/animal_tsuchinoko.png';
import imgSkyfish from '@/assets/fantasy_skyfish.png';
import imgTatsu from '@/assets/fish_tatsunootoshigo.png';
import imgHouse from '@/assets/house_1f.png';
import seMove from '@/assets/spo_ge_syogi_s03.mp3';
import imgBigFoot from '@/assets/uma_bigfoot.png';
import imgChupaca from '@/assets/uma_chupacabra_old.png';
import imgJersey from '@/assets/uma_jersey_devil.png';
import imgMothman from '@/assets/uma_mothman.png';
import imgWasabi from '@/assets/vegetable_seiyou_wasabi_horseradish.png';
import { Audio } from '@/lib/engine';

console.log(seMove);

export const getPieceImage = (kind: string): string | null => {
  switch (kind) {
    case 'house':
      return imgHouse;
    case 'tsuchinoko':
      return imgTsuchinoko;
    case 'big-foot':
      return imgBigFoot;
    case 'chupacabra':
      return imgChupaca;
    case 'jersey-devil':
      return imgJersey;
    case 'moth-man':
      return imgMothman;
    case 'sky-fish':
      return imgSkyfish;
    case 'wasabi':
      return imgWasabi;
    case 'sea-horse':
      return imgTatsu;
    default:
      return null;
  }
};

export const loadAudioAssets = () =>
  Audio.load({
    move: {
      gain: 1,
      src: seMove,
      loop: false,
    },
  });
