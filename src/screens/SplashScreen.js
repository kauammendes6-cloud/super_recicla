// src/screens/SplashScreen.js
import React, { useEffect } from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Game'); // Navega para a tela 'Game' e impede o retorno à Splash
    }, 4000); // 4000 milissegundos = 4 segundos

    return () => clearTimeout(timer); // Limpa o timer se o componente for desmontado
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/logo.png')} // Caminho para sua logo
        style={styles.logo}
        resizeMode="contain" // Garante que a imagem se ajuste sem cortar
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#87CEEB', // Um azul claro ou outra cor que combine com sua logo
  },
  logo: {
    width: width * 0.7, // 70% da largura da tela
    height: height * 0.4, // 40% da altura da tela
    // Você pode ajustar width e height para o tamanho ideal da sua logo
  },
});

export default SplashScreen;