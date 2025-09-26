// src/core/systems.js (CORRIGIDO)

import { width, height, TRASH_FALL_SPEED, SPAWN_INTERVAL, TRASH_SIZE, TRASH_TYPES, HERO_SIZE, BIN_SIZE } from '../constants';
import Trash from '../components/game/Trash';

let trashCounter = 2;
let lastTrashSpawnTime = 0;

// Sistema para criar novos lixos
const spawnTrash = (entities) => {
  const currentTime = Date.now();
  if (currentTime - lastTrashSpawnTime > SPAWN_INTERVAL) {
    trashCounter++;
    const newTrashType = Object.values(TRASH_TYPES)[Math.floor(Math.random() * Object.values(TRASH_TYPES).length)];
    entities[`trash${trashCounter}`] = {
      id: trashCounter,
      position: { x: Math.random() * (width - TRASH_SIZE) + TRASH_SIZE / 2, y: -TRASH_SIZE },
      type: newTrashType,
      renderer: <Trash />,
      velocity: TRASH_FALL_SPEED,
      isTrash: true,
      isCarried: false,
    };
    lastTrashSpawnTime = currentTime;
  }
  return entities;
};

// Sistema para mover os lixos que NÃO estão sendo carregados
const moveTrash = (entities, { dispatch }) => {
  Object.keys(entities).forEach(key => {
    const trash = entities[key];
    if (trash && trash.isTrash && !trash.isCarried) { // Só move se não estiver sendo carregado
      trash.position.y += trash.velocity;
      if (trash.position.y > height) {
        dispatch({ type: 'incorrect-discard' });
        delete entities[key];
      }
    }
  });
  return entities;
};

// Sistema principal que controla o herói
const heroController = (entities, { touches, dispatch }) => {
  const hero = entities.hero;
  
  const start = touches.find(t => t.type === 'start');
  const move = touches.find(t => t.type === 'move');
  const end = touches.find(t => t.type === 'end');

  // Começa a arrastar o herói
  if (start) {
    const touchPos = { x: start.event.pageX, y: start.event.pageY };
    const heroPos = hero.position;
    const distance = Math.sqrt(Math.pow(touchPos.x - heroPos.x, 2) + Math.pow(touchPos.y - heroPos.y, 2));
    if (distance < HERO_SIZE) {
      hero.isDragging = true;
      hero.dragOffset = { x: touchPos.x - heroPos.x, y: touchPos.y - heroPos.y };
    }
  }

  // Move o herói enquanto arrasta
  if (move && hero.isDragging) {
    hero.position.x = move.event.pageX - hero.dragOffset.x;
    hero.position.y = move.event.pageY - hero.dragOffset.y;
  }

  // Para de arrastar
  if (end && hero.isDragging) {
    hero.isDragging = false;
  }

  // Lógica de Coleta e Descarte Automático
  if (hero.isDragging) {
    // 1. Lógica de Coleta
    if (!hero.carryingTrashId) { // Se o herói não estiver carregando nada
      Object.keys(entities).forEach(key => {
        const trash = entities[key];
        if (trash && trash.isTrash && !trash.isCarried) {
          const distance = Math.sqrt(Math.pow(hero.position.x - trash.position.x, 2) + Math.pow(hero.position.y - trash.position.y, 2));
          if (distance < (HERO_SIZE / 2 + TRASH_SIZE / 2)) {
            trash.isCarried = true;
            hero.carryingTrashId = trash.id;
          }
        }
      });
    }

    // 2. Lógica de Descarte
    if (hero.carryingTrashId) {
      Object.keys(entities).forEach(key => {
        const bin = entities[key];
        // --- CORREÇÃO ESTÁ AQUI ---
        // Verificamos se a entidade 'bin' existe ANTES de tentar ler a propriedade 'isBin'
        if (bin && bin.isBin) {
          const distance = Math.sqrt(Math.pow(hero.position.x - bin.position.x, 2) + Math.pow(hero.position.y - bin.position.y, 2));
          if (distance < (HERO_SIZE / 2 + BIN_SIZE / 2)) {
            const carriedTrash = entities[`trash${hero.carryingTrashId}`];
            if (carriedTrash) {
              const correct = carriedTrash.type === bin.type;
              dispatch({ type: correct ? 'correct-discard' : 'incorrect-discard' });
              delete entities[`trash${hero.carryingTrashId}`];
              hero.carryingTrashId = null; // Libera o herói para pegar outro lixo
            }
          }
        }
      });
    }
  }

  // Faz o lixo carregado seguir a posição do herói
  if (hero.carryingTrashId) {
    const carriedTrash = entities[`trash${hero.carryingTrashId}`];
    if (carriedTrash) {
      carriedTrash.position.x = hero.position.x;
      carriedTrash.position.y = hero.position.y - HERO_SIZE / 4; // Um pouco acima do herói
    }
  }

  return entities;
};

// Agrupa todos os sistemas para exportação
export default [
  moveTrash,
  spawnTrash,
  heroController,
];