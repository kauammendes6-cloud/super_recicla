// src/components/game/Bin.js
import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { BIN_SIZE, BIN_IMAGES } from '../../constants';

const Bin = ({ position, type }) => { // 'position' { x, y } e 'type' (papel, plástico, etc.)
  if (!BIN_IMAGES[type]) {
    console.warn(`Imagem para a lixeira do tipo '${type}' não encontrada.`);
    return null;
  }
  return (
    <Image
      source={BIN_IMAGES[type]} // Seleciona a imagem com base no tipo de lixeira
      style={[
        styles.bin,
        {
          left: position.x - BIN_SIZE / 2, // Centraliza a imagem no ponto de posição
          top: position.y - BIN_SIZE / 2,
        },
      ]}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  bin: {
    width: BIN_SIZE,
    height: BIN_SIZE,
    position: 'absolute',
  },
});

export default Bin;