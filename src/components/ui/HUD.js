// src/components/ui/HUD.js
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { UI_IMAGES, INITIAL_LIVES, width } from '../../constants';

const HUD = ({ score, lives }) => {
  const lifeIcons = Array.from({ length: INITIAL_LIVES }).map((_, index) => (
    <Image
      key={index}
      source={UI_IMAGES.LIFE_ICON}
      style={[styles.lifeIcon, { tintColor: index < lives ? '#FF0000' : '#888' }]} // Vermelho se tiver vida, cinza se perdeu
      resizeMode="contain"
    />
  ));

  return (
    <View style={styles.container}>
      <View style={styles.scoreContainer}>
        <Text style={styles.scoreText}>Pontos: {score}</Text>
      </View>
      <View style={styles.livesContainer}>
        {lifeIcons}
      </View>
      {/* O cronômetro pode ser adicionado aqui com um componente separado */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 40, // Ajuste conforme a área segura do dispositivo
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.4)', // Fundo semi-transparente para o HUD
    borderRadius: 10,
  },
  scoreContainer: {
    flex: 1,
  },
  scoreText: {
    fontSize: width * 0.05, // Tamanho responsivo
    color: 'white',
    fontWeight: 'bold',
  },
  livesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lifeIcon: {
    width: width * 0.07, // Tamanho responsivo
    height: width * 0.07,
    marginHorizontal: 2,
  },
});

export default HUD;