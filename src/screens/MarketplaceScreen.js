import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import GlassCard from '../components/GlassCard';
import HexagonBackground from '../components/HexagonBackground';
import { Ionicons } from '@expo/vector-icons';

const TRADES = [
  { id: '1', title: 'Calculus III Masterclass', author: 'Alex B.', price: '50 XP', icon: '📐', rating: 4.8 },
  { id: '2', title: 'React Hooks Deep Dive', author: 'Sarah K.', price: '120 XP', icon: '⚛️', rating: 4.9 },
  { id: '3', title: 'Ancient Greek History', author: 'Jason M.', price: '30 XP', icon: '🏛️', rating: 4.5 },
  { id: '4', title: 'Organic Chemistry Notes', author: 'Elena R.', price: '80 XP', icon: '🧪', rating: 4.7 },
  { id: '5', title: 'Piano Basics for Beginners', author: 'David L.', price: 'Free', icon: '🎹', rating: 4.9 },
];

export default function MarketplaceScreen({ navigation }) {
  const { colors, isDark } = useTheme();

  const renderTradeItem = ({ item }) => (
    <GlassCard style={styles.tradeCard}>
      <View style={styles.tradeIconContainer}>
        <Text style={styles.tradeIcon}>{item.icon}</Text>
      </View>
      <View style={styles.tradeInfo}>
        <Text style={[Typography.h3, { color: colors.text }]}>{item.title}</Text>
        <Text style={[Typography.caption, { color: colors.textSecondary }]}>by {item.author}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={colors.primary} />
          <Text style={[styles.ratingText, { color: colors.textSecondary }]}>{item.rating}</Text>
        </View>
      </View>
      <TouchableOpacity style={[styles.buyButton, { backgroundColor: colors.primary }]}>
        <Text style={styles.buyButtonText}>{item.price}</Text>
      </TouchableOpacity>
    </GlassCard>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[Typography.h2, { color: colors.text, marginLeft: 16 }]}>Knowledge Market</Text>
        <View style={styles.xpBadge}>
          <Text style={[styles.xpText, { color: colors.primary }]}>1,240 XP</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={colors.textSecondary} />
          <Text style={[styles.searchPlaceholder, { color: colors.textSecondary }]}>Search topics, experts...</Text>
        </View>

        <Text style={[Typography.h3, { color: colors.text, marginBottom: 16 }]}>Top Trades</Text>
        <FlatList
          data={TRADES}
          renderItem={renderTradeItem}
          keyExtractor={item => item.id}
          scrollEnabled={false}
        />

        <View style={styles.createListingSection}>
          <GlassCard style={styles.createListingCard}>
            <Text style={[Typography.h3, { color: colors.text }]}>Got something to teach?</Text>
            <Text style={[Typography.body, { color: colors.textSecondary, marginTop: 8 }]}>List your expertise and earn XP from other students.</Text>
            <TouchableOpacity style={[styles.listButton, { borderColor: colors.primary }]}>
              <Text style={[styles.listButtonText, { color: colors.primary }]}>Create Listing</Text>
            </TouchableOpacity>
          </GlassCard>
        </View>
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
  xpBadge: {
    backgroundColor: 'rgba(251, 192, 45, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(251, 192, 45, 0.3)',
  },
  xpText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  searchPlaceholder: {
    marginLeft: 12,
    fontSize: 16,
  },
  tradeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
  },
  tradeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  tradeIcon: {
    fontSize: 24,
  },
  tradeInfo: {
    flex: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    marginLeft: 4,
  },
  buyButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buyButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },
  createListingSection: {
    marginTop: 24,
  },
  createListingCard: {
    padding: 20,
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 2,
  },
  listButton: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  listButtonText: {
    fontWeight: 'bold',
  }
});
