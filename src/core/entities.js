// src/core/entities.js (ATUALIZADO)

import { width, height, HERO_SIZE, TRASH_TYPES, TRASH_SIZE, TRASH_FALL_SPEED } from '../constants';
import Hero from '../components/game/Hero';
import Bin from '../components/game/Bin';
import Trash from '../components/game/Trash';

export const setupWorld = (binPositions) => {
  let entities = {
    hero: {
      position: { x: width / 2, y: height - HERO_SIZE * 1.5 },
      renderer: <Hero />,
      // Propriedades para a nova lógica
      isDragging: false,
      dragOffset: { x: 0, y: 0 },
      carryingTrashId: null, // Guarda o ID do lixo que o herói está carregando
    },
  };

  if (binPositions && binPositions.forEach) {
    binPositions.forEach((binConfig, index) => {
      entities[`bin${index}`] = {
        position: { x: binConfig.x, y: binConfig.y },
        type: binConfig.type,
        renderer: <Bin />,
        isBin: true,
      };
    });
  }

  // Lixo inicial para teste
  entities.trash1 = {
    id: 1,
    position: { x: width * 0.3, y: -TRASH_SIZE },
    type: TRASH_TYPES.PLASTIC,
    renderer: <Trash />,
    velocity: TRASH_FALL_SPEED,
    isTrash: true,
    isCarried: false, // Propriedade para saber se o lixo está sendo carregado
  };
  entities.trash2 = {
    id: 2,
    position: { x: width * 0.7, y: -TRASH_SIZE * 2 },
    type: TRASH_TYPES.PAPER,
    renderer: <Trash />,
    velocity: TRASH_FALL_SPEED,
    isTrash: true,
    isCarried: false,
  };

  return entities;
};