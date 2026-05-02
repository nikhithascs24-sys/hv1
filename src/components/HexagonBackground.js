import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path, Defs, Pattern, Rect } from 'react-native-svg';
import { useTheme } from '../theme/ThemeContext';

export default function HexagonBackground() {
  const { colors, isDark } = useTheme();

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg height="100%" width="100%">
        <Defs>
          <Pattern id="hex" width="40" height="70" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
            <Path
              d="M20 0 L40 10 L40 30 L20 40 L0 30 L0 10 Z"
              fill="none"
              stroke={colors.primary}
              strokeWidth="1"
              strokeOpacity={isDark ? "0.15" : "0.1"}
            />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#hex)" />
      </Svg>
    </View>
  );
}
