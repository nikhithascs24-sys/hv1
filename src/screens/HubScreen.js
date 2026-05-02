import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import HexagonBackground from '../components/HexagonBackground';
import { Ionicons } from '@expo/vector-icons';

export default function HubScreen({ navigation }) {
  const { colors, isDark } = useTheme();

  const features = [
    { 
      title: 'Knowledge Trade', 
      desc: 'Exchange expertise with others', 
      icon: 'cart-outline', 
      screen: 'Marketplace',
      color: colors.primary 
    },
    { 
      title: 'Study Partner', 
      desc: 'Collaborate and keep each other accountable', 
      icon: 'people-outline', 
      screen: 'Partner',
      color: colors.blueAccent 
    },
    { 
      title: 'Collab Solve', 
      desc: 'Solve problems together in real-time', 
      icon: 'code-working-outline', 
      screen: 'CollabRoom',
      color: colors.purpleAccent 
    },
    { 
      title: 'Leaderboard', 
      desc: 'See how you rank globally', 
      icon: 'trophy-outline', 
      screen: 'Stats', // Or a dedicated leaderboard
      color: colors.greenAccent 
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[Typography.h1, { color: colors.text, marginBottom: 8 }]}>Feature Hub</Text>
        <Text style={[Typography.body, { color: colors.textSecondary, marginBottom: 32 }]}>
          Explore all the tools available in your Hive.
        </Text>

        <View style={styles.grid}>
          {features.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.cardWrapper}
              onPress={() => navigation.navigate(item.screen)}
            >
              <GlassCard style={[styles.card, { borderTopColor: item.color, borderTopWidth: 3 }]}>
                <View style={[styles.iconCircle, { backgroundColor: item.color + '20' }]}>
                  <Ionicons name={item.icon} size={28} color={item.color} />
                </View>
                <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>{item.desc}</Text>
              </GlassCard>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { padding: 24 },
  grid: {
    gap: 16,
  },
  cardWrapper: {
    width: '100%',
  },
  card: {
    padding: 20,
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 20,
  }
});
