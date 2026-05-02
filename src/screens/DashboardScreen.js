import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import HexagonBackground from '../components/HexagonBackground';
import { Ionicons } from '@expo/vector-icons';

const QUOTES = [
  "Small progress is still progress.",
  "Your mind is a hive of potential.",
  "Focus on the step, not the mountain.",
  "Keep buzzing toward your goals.",
  "Simple is the ultimate sophistication.",
  "One task at a time."
];

export default function DashboardScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <View style={styles.content}>
        
        {/* Simplified Logo */}
        <View style={styles.logoContainer}>
          <Image 
            source={require('../assets/glowy_logo.png')} 
            style={[styles.logo, { shadowColor: colors.primary, shadowRadius: 15, shadowOpacity: 0.6, shadowOffset: { width: 0, height: 0 } }]} 
          />
          <Text style={[styles.appName, { color: colors.primary }]}>Hive Mind</Text>
        </View>

        {/* Dynamic Minimal Quote */}
        <Text style={[styles.quoteText, { color: colors.textSecondary }]}>
          "{quote}"
        </Text>

        {/* Minimal Score/Streak Row */}
        <View style={styles.streakRow}>
          <Text style={[styles.streakText, { color: colors.text }]}>🔥 12 Days</Text>
          <View style={[styles.divider, { backgroundColor: colors.border }]} />
          <Text style={[styles.streakText, { color: colors.text }]}>🐝 840 Score</Text>
        </View>

        {/* One Main Action */}
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: colors.primary }]}
          onPress={() => navigation.navigate('Plan')}
        >
          <Text style={styles.actionText}>Go to Today's Plan</Text>
          <Ionicons name="arrow-forward" size={18} color="#000" />
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8,
    letterSpacing: 1,
  },
  quoteText: {
    fontSize: 16,
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 48,
    paddingHorizontal: 20,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 48,
  },
  streakText: {
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 20,
    marginHorizontal: 16,
  },
  actionButton: {
    flexDirection: 'row',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  actionText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  }
});
