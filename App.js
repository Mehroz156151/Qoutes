import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function App() {
  const quotes = [
    "Believe you can and you're halfway there.",
    "The only way to do great work is to love what you do.",
    "Don't watch the clock; do what it does. Keep going.",
    "You are stronger than you think.",
    "Every day is a second chance."
  ];

  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [fadeAnim] = useState(new Animated.Value(1));

  const showRandomQuote = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
        easing: Easing.in(Easing.ease),
      }),
    ]).start();

    let randomIndex = Math.floor(Math.random() * quotes.length);
    setCurrentQuote(quotes[randomIndex]);
  };

  return (
    <Pressable style={{ flex: 1 }} onPress={showRandomQuote}>
      <LinearGradient
        colors={['#ff9a9e', '#fad0c4']}
        style={styles.container}
      >
        <Animated.View style={[styles.quoteCard, { opacity: fadeAnim }]}>
          <Text style={styles.quoteText}>{currentQuote}</Text>
        </Animated.View>
        <Text style={styles.hintText}>Tap anywhere for a new quote</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  quoteCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    padding: 30,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10, // for Android shadow
    marginBottom: 20,
  },
  quoteText: {
    fontSize: 24,
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#333',
  },
  hintText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
});
