// src/components/game/Hero.js
import React from 'react';
import { Image, StyleSheet } from 'react-native';
import { HERO_SIZE } from '../../constants';

const Hero = ({ position }) => { // 'position' será um objeto { x, y } passado pelo GameEngine
  return (
    <Image
      source={require('../../../assets/images/hero.png')} // Caminho para a imagem do herói
      style={[
        styles.hero,
        {
          left: position.x - HERO_SIZE / 2, // Centraliza o herói no ponto de toque/arrasto
          top: position.y - HERO_SIZE / 2,
        },
      ]}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  hero: {
    width: HERO_SIZE,
    height: HERO_SIZE,
    position: 'absolute',
  },
});

export default Hero;