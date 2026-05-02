import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import HexagonBackground from '../components/HexagonBackground';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[Typography.h1, { color: colors.text }]}>Profile</Text>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.profileInfo}>
          <Image 
            source={require('../assets/glowy_logo.png')} 
            style={[styles.avatar, { shadowColor: colors.primary, shadowRadius: 10, shadowOpacity: 0.5, shadowOffset: { width: 0, height: 0 } }]} 
          />
          <Text style={[Typography.h2, { color: colors.text, marginTop: 16 }]}>Nandhana</Text>
          <View style={[styles.proBadge, { borderColor: colors.primary, backgroundColor: isDark ? 'rgba(251, 192, 45, 0.2)' : 'rgba(251, 192, 45, 0.1)' }]}>
            <Text style={[styles.proText, { color: colors.primary }]}>Pro Member</Text>
          </View>
        </View>

        {/* Theme Toggle */}
        <GlassCard style={styles.themeToggleCard}>
          <View style={styles.themeToggleRow}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name={isDark ? "moon" : "sunny"} size={20} color={colors.primary} />
              <Text style={[Typography.body, { color: colors.text, marginLeft: 12 }]}>Dark Mode</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={isDark ? colors.white : '#f4f3f4'}
            />
          </View>
        </GlassCard>

        <View style={styles.statsRow}>
          <GlassCard style={styles.statCard}>
            <Text style={[Typography.h2, { color: colors.text }]}>342</Text>
            <Text style={[Typography.caption, { color: colors.textSecondary }]}>Hive Score</Text>
          </GlassCard>
          <GlassCard style={styles.statCard}>
            <Text style={[Typography.h2, { color: colors.text }]}>12</Text>
            <Text style={[Typography.caption, { color: colors.textSecondary }]}>Day Streak</Text>
          </GlassCard>
        </View>

        <View style={styles.section}>
          <Text style={[Typography.h3, { color: colors.text, marginBottom: 16 }]}>Achievements</Text>
          
          <GlassCard style={styles.achievementCard}>
            <View style={[styles.achievementIcon, { backgroundColor: colors.surfaceHighlight }]}>
              <Text style={{ fontSize: 24 }}>🌅</Text>
            </View>
            <View style={styles.achievementText}>
              <Text style={[Typography.h3, { color: colors.text }]}>Early Bird</Text>
              <Text style={[Typography.caption, { color: colors.textSecondary }]}>Studied before 8 AM for 5 days</Text>
            </View>
          </GlassCard>

          <GlassCard style={styles.achievementCard}>
            <View style={[styles.achievementIcon, { backgroundColor: colors.surfaceHighlight }]}>
              <Text style={{ fontSize: 24 }}>🎯</Text>
            </View>
            <View style={styles.achievementText}>
              <Text style={[Typography.h3, { color: colors.text }]}>Deep Focus</Text>
              <Text style={[Typography.caption, { color: colors.textSecondary }]}>Completed a 2-hour session</Text>
            </View>
          </GlassCard>

          <GlassCard style={styles.achievementCard}>
            <View style={[styles.achievementIcon, { backgroundColor: colors.surfaceHighlight }]}>
              <Text style={{ fontSize: 24 }}>📚</Text>
            </View>
            <View style={styles.achievementText}>
              <Text style={[Typography.h3, { color: colors.text }]}>Knowledge Seeker</Text>
              <Text style={[Typography.caption, { color: colors.textSecondary }]}>Mastered 3 new topics this week</Text>
            </View>
          </GlassCard>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 20, flexGrow: 1, paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 96,
    height: 96,
    resizeMode: 'contain',
  },
  proBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 8,
  },
  proText: {
    ...Typography.small,
    fontWeight: 'bold',
  },
  themeToggleCard: {
    padding: 16,
    marginBottom: 24,
  },
  themeToggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  achievementText: {
    flex: 1,
  }
});
