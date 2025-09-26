// App.js
import 'react-native-gesture-handler'; // importante ser a primeira linha
import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, Animated, Easing, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { Audio } from 'expo-av'; // Importando o módulo de Áudio
import AppNavigator from './src/navigation/AppNavigator';

const slides = [
  {
    background: require('./assets/images/city-suja.png'),
    character: null,
    text: 'A cidade estava coberta de lixo, o ar poluído e as ruas tristes... ninguém sabia se havia esperança.',
    audio: require('./assets/sounds/1.mp3'), // Áudio da primeira fala
    duration: 9000, // 9 segundos
  },
  {
    background: require('./assets/images/city-suja.png'),
    character: require('./assets/images/hero.png'),
    text: 'De repente, entre nuvens de poluição, surgiu a heroína Super Recicla, pronta para salvar o dia!',
    audio: require('./assets/sounds/2.mp3'), // Áudio da segunda fala
    duration: 9000, // 9 segundos
  },
  {
    background: require('./assets/images/city-suja.png'),
    character: require('./assets/images/hero-agindo.png'),
    text: 'Ela varreu a cidade com sua lata mágica, cada lixo desaparecendo e dando lugar a cores e vida.',
    audio: require('./assets/sounds/3.mp3'), // Áudio da terceira fala
    duration: 8000, // 8 segundos
  },
  {
    background: require('./assets/images/city-limpa.png'),
    character: require('./assets/images/hero.png'),
    text: 'A cidade floresceu novamente, ruas coloridas, pessoas sorrindo e o ar puro... tudo graças à Super Recicla!',
    audio: require('./assets/sounds/4.mp3'), // Áudio da quarta fala
    duration: 10000, // 10 segundos
  },
];

export default function App() {
  const [gameState, setGameState] = useState('pre-intro'); // Controla o estado: pre-intro, intro, game
  const [currentSlide, setCurrentSlide] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const moveAnim = useRef(new Animated.Value(0)).current;
  const soundRef = useRef(null); // Referência para o objeto de som

  useEffect(() => {
    // Só executa a lógica da introdução se estivermos nesse estado
    if (gameState !== 'intro') {
        return;
    }

    const playSound = async () => {
      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
      }
      try {
        const { sound } = await Audio.Sound.createAsync(slides[currentSlide].audio);
        soundRef.current = sound;
        await sound.playAsync();
      } catch (error) {
        console.error("Erro ao carregar o som:", error);
      }
    };

    playSound();
    fadeIn();
    moveCharacter();

    if (currentSlide < slides.length - 1) {
      const timer = setTimeout(() => {
        fadeOut(() => {
          setCurrentSlide(currentSlide + 1);
          fadeAnim.setValue(0);
          moveAnim.setValue(0);
        });
      }, slides[currentSlide].duration);
      return () => clearTimeout(timer);
    } else {
      const endTimer = setTimeout(() => {
        if (soundRef.current) {
            soundRef.current.stopAsync();
            soundRef.current.unloadAsync();
        }
        setGameState('game'); // Ao final da intro, vai para o jogo
      }, slides[currentSlide].duration);
      return () => clearTimeout(endTimer);
    }
  }, [currentSlide, gameState]); // Adicionado gameState como dependência

  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);


  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
      easing: Easing.inOut(Easing.ease),
    }).start();
  };

  const fadeOut = (callback) => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 1000,
      useNativeDriver: true,
      easing: Easing.inOut(Easing.ease),
    }).start(() => callback && callback());
  };

  const moveCharacter = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(moveAnim, { toValue: -10, duration: 1000, useNativeDriver: true }),
        Animated.timing(moveAnim, { toValue: 10, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  };

  if (gameState === 'pre-intro') {
    return (
      <ImageBackground source={require('./assets/images/city-suja.png')} style={styles.background} resizeMode="cover">
        <View style={styles.overlay}>
          <View style={styles.buttonContainer}>
            <Text style={styles.title}>Super Recicla</Text>
            <TouchableOpacity style={styles.button} onPress={() => setGameState('intro')}>
              <Text style={styles.buttonText}>Ver História</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => setGameState('game')}>
              <Text style={styles.buttonText}>Ir para o Jogo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    );
  }

  if (gameState === 'intro') {
    const { background, character, text } = slides[currentSlide];
    return (
      <ImageBackground source={background} style={styles.background} resizeMode="cover">
        <View style={styles.overlay}>
          {character && (
            <Animated.Image
              source={character}
              style={[
                styles.character,
                { opacity: fadeAnim, transform: [{ translateY: moveAnim }] },
              ]}
              resizeMode="contain"
            />
          )}
          <Animated.Text style={[styles.text, { opacity: fadeAnim }]}>{text}</Animated.Text>
        </View>
      </ImageBackground>
    );
  }

  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  character: {
    width: 220,
    height: 220,
    marginBottom: 30,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 50,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: {width: -1, height: 1},
    textShadowRadius: 10
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%'
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 20,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

