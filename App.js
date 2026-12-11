
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView
} from 'react-native';

const words = [
  { english: 'APPLE', portuguese: 'MAÇÃ', emoji: '🍎' },
  { english: 'HOUSE', portuguese: 'CASA', emoji: '🏠' },
  { english: 'BOOK', portuguese: 'LIVRO', emoji: '📚' },
  { english: 'WATER', portuguese: 'ÁGUA', emoji: '💧' },
  { english: 'SUN', portuguese: 'SOL', emoji: '☀️' }
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  const word = words[index];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.brand}>NeuroEnglish</Text>
      <Text style={styles.subtitle}>
        Learn with your brain.
      </Text>

      <Text style={styles.level}>ENGLISH • LEVEL A1</Text>

      <Text style={styles.heading}>
        Train your visual memory
      </Text>

      <Text style={styles.instruction}>
        Observe the image and learn the word.
      </Text>

      <View style={styles.card}>
        <Text style={styles.emoji}>{word.emoji}</Text>
        <Text style={styles.word}>{word.english}</Text>

        {visible ? (
          <Text style={styles.translation}>
            {word.portuguese}
          </Text>
        ) : (
          <Text style={styles.hint}>
            What does it mean?
          </Text>
        )}
      </View>

      <TouchableOpacity
        style={styles.primary}
        onPress={() => setVisible(!visible)}
      >
        <Text style={styles.buttonText}>
          {visible ? 'Hide translation' : 'Reveal translation'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondary}
        onPress={() => {
          setIndex((index + 1) % words.length);
          setVisible(false);
        }}
      >
        <Text style={styles.secondaryText}>
          Next word →
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        SMALL STEPS. GREAT LEARNING.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F8F5FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    paddingTop: 65
  },
  brand: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6941A5'
  },
  subtitle: {
    color: '#887A9D',
    fontSize: 15,
    marginTop: 5
  },
  level: {
    color: '#7655A7',
    fontWeight: 'bold',
    marginTop: 40
  },
  heading: {
    color: '#34234D',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 25,
    textAlign: 'center'
  },
  instruction: {
    color: '#80758F',
    marginTop: 10,
    textAlign: 'center'
  },
  card: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    marginTop: 35,
    elevation: 4
  },
  emoji: {
    fontSize: 90,
    marginBottom: 20
  },
  word: {
    color: '#6941A5',
    fontSize: 34,
    fontWeight: 'bold',
    letterSpacing: 2
  },
  translation: {
    color: '#4E956C',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 15
  },
  hint: {
    color: '#A49AAA',
    marginTop: 15
  },
  primary: {
    backgroundColor: '#7651AD',
    padding: 18,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
    marginTop: 25
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  },
  secondary: {
    padding: 18,
    marginTop: 8
  },
  secondaryText: {
    color: '#6941A5',
    fontWeight: 'bold',
    fontSize: 17
  },
  footer: {
    color: '#A49AAA',
    fontSize: 10,
    marginTop: 45,
    letterSpacing: 1
  }
});
