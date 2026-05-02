import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useTheme } from '../theme/ThemeContext';

export default function GlassCard({ children, style, intensity = 20 }) {
  const { colors, isDark } = useTheme();

  return (
    <View style={[
      styles.container, 
      { 
        backgroundColor: isDark ? 'rgba(30, 30, 30, 0.4)' : 'rgba(255, 255, 255, 0.6)',
        borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
      },
      style
    ]}>
      <BlurView intensity={intensity} tint={isDark ? "dark" : "light"} style={styles.blurView}>
        {children}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
  },
  blurView: {
    padding: 20,
  },
});
