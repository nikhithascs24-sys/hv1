import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeContext';
import { Typography } from '../theme/colors';
import HoneyButton from '../components/HoneyButton';
import HexagonBackground from '../components/HexagonBackground';

export default function OnboardingScreen({ navigation }) {
  const { colors, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <HexagonBackground />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.centerContent}>
          <Image
            source={require("../assets/glowy_logo.png")}
            style={[styles.logoImage, { shadowColor: colors.primary, shadowRadius: 20, shadowOpacity: 0.8, shadowOffset: { width: 0, height: 0 } }]}
          />
          
          <View style={styles.titleContainer}>
            <Text style={[styles.title, { color: colors.primary }]}>Hive Mind</Text>
            <View style={[styles.underline, { backgroundColor: colors.primary }]} />
          </View>

          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            Your collective intelligence hub
          </Text>

          <View style={styles.quoteBox}>
            <Text style={[styles.quote, { color: colors.text }]}>
              "Synchronize your focus, trade your knowledge, and build your empire of wisdom."
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <HoneyButton
            title="Get Started"
            onPress={() => navigation.navigate("MainTabs")}
            icon="arrow-forward"
          />
          
          <TouchableOpacity 
            style={styles.loginLink}
            onPress={() => navigation.navigate("MainTabs")}
          >
            <Text style={[styles.loginText, { color: colors.textSecondary }]}>
              Already a member? <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Login</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 32,
    flexGrow: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  centerContent: {
    alignItems: 'center',
    marginTop: 60,
    width: '100%',
  },
  logoImage: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -1,
    textShadowColor: 'rgba(251, 192, 45, 0.3)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  underline: {
    height: 4,
    width: 60,
    borderRadius: 2,
    marginTop: -4,
  },
  tagline: {
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontWeight: '600',
    marginBottom: 40,
    textAlign: 'center',
  },
  quoteBox: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  quote: {
    fontSize: 20,
    lineHeight: 32,
    textAlign: 'center',
    fontStyle: 'italic',
    opacity: 0.9,
  },
  footer: {
    width: '100%',
    marginBottom: 40,
    gap: 20,
  },
  loginLink: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  loginText: {
    fontSize: 14,
  }
});
