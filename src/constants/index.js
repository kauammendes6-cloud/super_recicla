// src/constants/index.js (ATUALIZADO)

import { Dimensions } from 'react-native';

export const { width, height } = Dimensions.get('window');

export const TRASH_TYPES = {
  PAPER: 'paper',
  PLASTIC: 'plastic',
  METAL: 'metal',
  GLASS: 'glass',
  ORGANIC: 'organic',
};

export const INITIAL_LIVES = 3;
export const INITIAL_SCORE = 0;

export const TRASH_FALL_SPEED = 1; 
export const SPAWN_INTERVAL = 1800; // Podemos voltar ao valor original ou ajustar conforme a jogabilidade.
export const MAX_TRASH_ON_SCREEN = 4; // <-- NOVA CONSTANTE AQUI

export const BIN_SIZE = width * 0.30; 
export const HERO_SIZE = width * 0.20; 
export const TRASH_SIZE = width * 0.12; 



export const TRASH_IMAGES = {
  [TRASH_TYPES.PAPER]: require('../../assets/images/trash-paper.png'),
  [TRASH_TYPES.PLASTIC]: require('../../assets/images/trash-plastic.png'),
  [TRASH_TYPES.METAL]: require('../../assets/images/trash-metal.png'),
  [TRASH_TYPES.GLASS]: require('../../assets/images/trash-glass.png'),
  [TRASH_TYPES.ORGANIC]: require('../../assets/images/trash-organic.png'),
};

export const BIN_IMAGES = {
  [TRASH_TYPES.PAPER]: require('../../assets/images/bin-paper.png'),
  [TRASH_TYPES.PLASTIC]: require('../../assets/images/bin-plastic.png'),
  [TRASH_TYPES.METAL]: require('../../assets/images/bin-metal.png'),
  [TRASH_TYPES.GLASS]: require('../../assets/images/bin-glass.png'),
  [TRASH_TYPES.ORGANIC]: require('../../assets/images/bin-organic.png'),
};

export const UI_IMAGES = {
  LIFE_ICON: require('../../assets/images/icon-life.png'),
};