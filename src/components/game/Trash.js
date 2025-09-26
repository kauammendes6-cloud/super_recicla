// src/components/game/Trash.js
import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { TRASH_SIZE, TRASH_IMAGES } from '../../constants';

const Trash = ({ position, type }) => { // 'position' { x, y } e 'type' (papel, plástico, etc.)
  if (!TRASH_IMAGES[type]) {
    console.warn(`Imagem para o tipo de lixo '${type}' não encontrada.`);
    return null;
  }
  return (
    <Image
      source={TRASH_IMAGES[type]} // Seleciona a imagem com base no tipo de lixo
      style={[
        styles.trash,
        {
          left: position.x - TRASH_SIZE / 2, // Centraliza a imagem no ponto de posição
          top: position.y - TRASH_SIZE / 2,
        },
      ]}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  trash: {
    width: TRASH_SIZE,
    height: TRASH_SIZE,
    position: 'absolute',
  },
});

export default Trash;