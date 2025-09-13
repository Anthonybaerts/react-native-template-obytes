/**
 * TabSelection Component
 * @description Tab selection component with circle indicator from Vakker design system
 * @example
 * ```tsx
 * import { TabSelection } from '@ui/components';
 * 
 * <TabSelection 
 *   label="Option 1" 
 *   color="blue" 
 *   active 
 * />
 * 
 * <TabSelection 
 *   label="Option 2" 
 *   color="green" 
 *   onPress={() => console.log('selected')}
 * />
 * ```
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  TouchableOpacityProps,
  ViewStyle,
  View,
} from 'react-native';
import { theme } from '../../tokens';

export interface TabSelectionProps extends Omit<TouchableOpacityProps, 'style'> {
  /**
   * Selection label text
   */
  label: string;
  
  /**
   * Color variant
   */
  color?: 'blue' | 'green' | 'yellow' | 'gray';
  
  /**
   * Active/selected state
   */
  active?: boolean;
  
  /**
   * Custom container style
   */
  style?: ViewStyle;
}

const colorMap = {
  blue: theme.colors.primary.main,
  green: theme.colors.success.main,
  yellow: '#FFD700',
  gray: theme.colors.gray[200],
} as const;

export function TabSelection({
  label,
  color = 'blue',
  active = false,
  style,
  ...props
}: TabSelectionProps) {
  const containerStyle = [
    styles.container,
    style,
  ];

  const circleStyle = [
    styles.circle,
    { borderColor: colorMap[color] },
    active && { backgroundColor: colorMap[color] },
  ];

  return (
    <TouchableOpacity
      style={containerStyle}
      activeOpacity={0.7}
      {...props}
    >
      <View style={styles.content}>
        <View style={circleStyle} />
        <Text style={styles.text}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderRadius: theme.radius.lg,
    backgroundColor: 'transparent',
    minWidth: 100,
  },
  
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[3],
  },
  
  circle: {
    width: 16,
    height: 16,
    borderRadius: theme.radius.circle,
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  
  text: {
    fontFamily: theme.typography.fontFamily.inter,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.white,
    textAlign: 'center',
  },
});
