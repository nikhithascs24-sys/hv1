import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import HexagonBackground from '../components/HexagonBackground';
import { Ionicons } from '@expo/vector-icons';
import ProgressBar from '../components/ProgressBar';

export default function PartnerSystemScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const [goals, setGoals] = useState([
    { id: '1', title: 'Finish 3 Leetcode Mediums', completed: true },
    { id: '2', title: 'Read 20 pages of OS text', completed: false },
    { id: '3', title: 'Review Binary Trees', completed: false },
  ]);

  const partnerProgress = 0.65; // 65%

  const toggleGoal = (id) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const nudgePartner = () => {
    Alert.alert("Nudge Sent!", "We've notified Rahul that you're waiting for his progress update. 🐝");
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[Typography.h2, { color: colors.text, marginLeft: 16 }]}>Study Partner</Text>
        <TouchableOpacity>
          <Ionicons name="chatbubble-ellipses" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Partner Info */}
        <GlassCard style={styles.partnerCard}>
          <View style={styles.partnerRow}>
            <Image source={{ uri: 'https://i.pravatar.cc/150?u=rahul' }} style={styles.partnerAvatar} />
            <View style={styles.partnerInfo}>
              <Text style={[Typography.h3, { color: colors.text }]}>Rahul Sharma</Text>
              <Text style={[Typography.caption, { color: colors.textSecondary }]}>Level 14 Focus Master</Text>
            </View>
            <TouchableOpacity style={[styles.nudgeButton, { backgroundColor: colors.primary }]} onPress={nudgePartner}>
              <Text style={styles.nudgeText}>Nudge</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>Partner's Daily Progress</Text>
              <Text style={[styles.progressPercent, { color: colors.primary }]}>{Math.round(partnerProgress * 100)}%</Text>
            </View>
            <ProgressBar progress={partnerProgress} color={colors.primary} />
            <Text style={[styles.statusText, { color: colors.textTertiary, marginTop: 8 }]}>Last studied 45 mins ago</Text>
          </View>
        </GlassCard>

        {/* Your Daily Goals */}
        <Text style={[Typography.h3, { color: colors.text, marginVertical: 16 }]}>Your Daily Goals</Text>
        {goals.map(goal => (
          <TouchableOpacity 
            key={goal.id} 
            style={[styles.goalItem, { backgroundColor: colors.surfaceHighlight }]}
            onPress={() => toggleGoal(goal.id)}
          >
            <Ionicons 
              name={goal.completed ? "checkbox" : "square-outline"} 
              size={24} 
              color={goal.completed ? colors.greenAccent : colors.textSecondary} 
            />
            <Text style={[styles.goalTitle, { color: colors.text, textDecorationLine: goal.completed ? 'line-through' : 'none', opacity: goal.completed ? 0.5 : 1 }]}>
              {goal.title}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Weekly Report Preview */}
        <GlassCard style={styles.reportCard}>
          <View style={styles.reportHeader}>
            <Ionicons name="stats-chart" size={20} color={colors.purpleAccent} />
            <Text style={[Typography.h3, { color: colors.text, marginLeft: 12 }]}>Weekly Report</Text>
          </View>
          <Text style={[Typography.body, { color: colors.textSecondary, marginTop: 8 }]}>
            You and Rahul are in the top 5% of pairs this week! You've completed 18/20 combined goals.
          </Text>
          <TouchableOpacity style={styles.viewReportButton}>
            <Text style={[styles.viewReportText, { color: colors.purpleAccent }]}>View Detailed Report</Text>
            <Ionicons name="chevron-forward" size={16} color={colors.purpleAccent} />
          </TouchableOpacity>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'space-between',
  },
  scrollContent: { padding: 20, paddingBottom: 40 },
  partnerCard: {
    padding: 20,
    marginBottom: 24,
  },
  partnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  partnerAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 16,
  },
  partnerInfo: {
    flex: 1,
  },
  nudgeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  nudgeText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },
  progressSection: {
    marginTop: 20,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 14,
  },
  progressPercent: {
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 12,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  goalTitle: {
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  reportCard: {
    marginTop: 12,
    padding: 20,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewReportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  viewReportText: {
    fontWeight: 'bold',
    marginRight: 4,
  }
});
