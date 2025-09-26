import React, { useRef, useState, useEffect } from 'react';
import { StyleSheet, ImageBackground, StatusBar, View, Text, Pressable, Animated, Vibration } from 'react-native';
import { GameEngine } from 'react-native-game-engine';
import { Audio } from 'expo-av';

// Constantes e componentes
import { width, height, INITIAL_SCORE, INITIAL_LIVES, TRASH_TYPES, BIN_SIZE } from '../constants';
import HUD from '../components/ui/HUD';
import { setupWorld } from '../core/entities';
import systems from '../core/systems';

// --- Componente para a Tela de Fim de Jogo / Vitória ---
const EndGameScreen = ({ status, score, onRestart }) => {
    const scaleAnim = useRef(new Animated.Value(0.5)).current;
    const opacityAnim = useRef(new Animated.Value(0)).current;

    const isWin = status === 'win';
    const title = isWin ? "Parabéns!" : "Fim de Jogo!";
    const scoreText = `Sua pontuação final: ${score}`;

    useEffect(() => {
        // Animação de entrada da tela
        Animated.parallel([
            Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
            Animated.timing(opacityAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
        ]).start();
    }, []);

    return (
        <View style={styles.overlay}>
            <Animated.View style={[styles.endGameContainer, { opacity: opacityAnim, transform: [{ scale: scaleAnim }] }]}>
                <Text style={styles.endGameTitle}>{title}</Text>
                <Text style={styles.endGameScore}>{scoreText}</Text>
                <Pressable onPress={onRestart}>
                    <View style={styles.restartButton}>
                        <Text style={styles.restartButtonText}>Jogar Novamente</Text>
                    </View>
                </Pressable>
            </Animated.View>
        </View>
    );
};


// --- Componente Principal do Jogo ---
const GameScreen = () => {
 const [running, setRunning] = useState(true);
 const [score, setScore] = useState(INITIAL_SCORE);
 const [lives, setLives] = useState(INITIAL_LIVES);
 const [gameState, setGameState] = useState('playing'); // playing, win, lose
 const gameEngineRef = useRef(null);
  const sounds = useRef({}).current;

 // --- Carregamento e Gerenciamento de Sons ---
 useEffect(() => {
  const loadSounds = async () => {
   try {
        // Música de fundo
    const { sound: gameMusic } = await Audio.Sound.createAsync(
     require('../../assets/sounds/game.mp3'),
     { isLooping: true, volume: 0.4 }
    );
        sounds.gameMusic = gameMusic;
        if (gameState === 'playing') await gameMusic.playAsync();

        // Efeitos sonoros
        const { sound: winSfx } = await Audio.Sound.createAsync(require('../../assets/sounds/win.mp3'));
        sounds.win = winSfx;
        const { sound: loseSfx } = await Audio.Sound.createAsync(require('../../assets/sounds/lose.mp3'));
        sounds.lose = loseSfx;
        const { sound: correctSfx } = await Audio.Sound.createAsync(require('../../assets/sounds/correct.mp3'));
        sounds.correct = correctSfx;

   } catch (error) { console.error("Erro ao carregar os sons:", error); }
  };

  loadSounds();

  // Limpeza: descarrega todos os sons ao sair da tela
  return () => {
   Object.values(sounds).forEach(sound => sound && sound.unloadAsync());
  };
 }, []);

 const playSound = async (type) => {
  try {
   if (sounds[type]) await sounds[type].replayAsync();
  } catch (error) { console.error(`Erro ao tocar o som ${type}:`, error); }
 };

  const handleEndGame = (status) => {
    setRunning(false);
    setGameState(status);
    playSound(status); // Toca 'win' ou 'lose'
    if (sounds.gameMusic) sounds.gameMusic.stopAsync();
  };

 const restartGame = () => {
  setScore(INITIAL_SCORE);
  setLives(INITIAL_LIVES);
  setGameState('playing');
  gameEngineRef.current.swap(setupWorld(binPositions));
  setRunning(true);
  if (sounds.gameMusic) sounds.gameMusic.playAsync();
 };

 const onEvent = (e) => {
    if (gameState !== 'playing') return;

  switch (e.type) {
   case 'correct-discard':
        playSound('correct');
        Vibration.vibrate(50);
    setScore((prev) => {
     const newScore = prev + 10;
     if (newScore >= 150) { // Limite de pontos para vencer
      handleEndGame('win');
     }
     return newScore;
    });
    break;

   case 'incorrect-discard':
        Vibration.vibrate([100, 200]);
    setLives((prev) => {
     const newLives = prev - 1;
     if (newLives <= 0) {
      handleEndGame('lose');
     }
     return newLives;
    });
    break;
  }
 };
 
 const binPositions = [
  { type: TRASH_TYPES.PAPER, x: width * 0.1, y: height - BIN_SIZE / 1.5 },
  { type: TRASH_TYPES.PLASTIC, x: width * 0.3, y: height - BIN_SIZE / 1.5 },
  { type: TRASH_TYPES.METAL, x: width * 0.5, y: height - BIN_SIZE / 1.5 },
  { type: TRASH_TYPES.GLASS, x: width * 0.7, y: height - BIN_SIZE / 1.5 },
  { type: TRASH_TYPES.ORGANIC, x: width * 0.9, y: height - BIN_SIZE / 1.5 },
 ];

    // =================================================================
    // DICA DE DEPURAÇÃO: Se o erro persistir, tente transformar a linha
    // abaixo em um comentário (ex: /* <HUD ... /> */ ).
    // Se o erro desaparecer, significa que o problema está no seu
    // arquivo HUD.js e não neste aqui.
    // =================================================================
 return (
  <ImageBackground
   source={require('../../assets/images/background.png')}
   style={styles.background}
   resizeMode="cover"
  >
   <StatusBar hidden />
   <GameEngine
    ref={gameEngineRef}
    style={styles.container}
    systems={systems}
    entities={setupWorld(binPositions)}
    running={running}
    onEvent={onEvent}
   >
    <HUD score={score} lives={lives} />
   </GameEngine>

      {gameState !== 'playing' && (
        <EndGameScreen
            status={gameState}
            score={score}
            onRestart={restartGame}
        />
      )}
  </ImageBackground>
 );
};

const styles = StyleSheet.create({
 background: { flex: 1, width: '100%', height: '100%' },
 container: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0, 0, 0, 0.6)', justifyContent: 'center', alignItems: 'center', padding: 20 },
  endGameContainer: { width: '90%', maxWidth: 400, padding: 20, backgroundColor: 'white', borderRadius: 20, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5 },
  endGameTitle: { fontSize: 32, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  endGameScore: { fontSize: 20, marginBottom: 30, textAlign: 'center' },
  restartButton: { backgroundColor: '#4CAF50', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 25, shadowColor: '#000', shadowOpacity: 0.2, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 },
  restartButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});

export default GameScreen;

