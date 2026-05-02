import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function CodeEditor({ initialCode = "" }) {
  const { colors, isDark } = useTheme();
  const [code, setCode] = useState(initialCode);
  const [partnerCursorPos] = useState(new Animated.ValueXY({ x: 50, y: 30 }));

  // Simulate partner moving cursor
  useEffect(() => {
    const moveCursor = () => {
      Animated.sequence([
        Animated.delay(2000),
        Animated.spring(partnerCursorPos, {
          toValue: { x: Math.random() * 200 + 20, y: Math.random() * 100 + 40 },
          useNativeDriver: false,
        }),
      ]).start(() => moveCursor());
    };
    moveCursor();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#1E1E1E' : '#F8F8F8', borderColor: colors.border }]}>
      {/* Line Numbers Simulation */}
      <View style={[styles.lineNumbers, { backgroundColor: isDark ? '#252525' : '#EEE' }]}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
          <Text key={n} style={[styles.lineNumberText, { color: colors.textTertiary }]}>{n}</Text>
        ))}
      </View>

      <View style={styles.editorArea}>
        <TextInput
          multiline
          value={code}
          onChangeText={setCode}
          style={[styles.input, { color: colors.text }]}
          spellCheck={false}
          autoCapitalize="none"
        />

        {/* Simulated Partner Cursor */}
        <Animated.View style={[styles.partnerCursor, partnerCursorPos.getLayout()]}>
          <View style={[styles.cursorLine, { backgroundColor: colors.primary }]} />
          <View style={[styles.cursorTag, { backgroundColor: colors.primary }]}>
            <Text style={styles.cursorTagText}>Rahul</Text>
          </View>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 250,
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  lineNumbers: {
    width: 35,
    paddingTop: 12,
    alignItems: 'center',
  },
  lineNumberText: {
    fontSize: 12,
    lineHeight: 20,
    fontFamily: 'monospace',
  },
  editorArea: {
    flex: 1,
    padding: 12,
    position: 'relative',
  },
  input: {
    fontSize: 14,
    fontFamily: 'monospace',
    lineHeight: 20,
    textAlignVertical: 'top',
    height: '100%',
  },
  partnerCursor: {
    position: 'absolute',
    width: 2,
    height: 20,
    zIndex: 10,
  },
  cursorLine: {
    width: 2,
    height: 20,
  },
  cursorTag: {
    position: 'absolute',
    top: -15,
    left: 2,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  cursorTagText: {
    color: '#000',
    fontSize: 10,
    fontWeight: 'bold',
  }
});
