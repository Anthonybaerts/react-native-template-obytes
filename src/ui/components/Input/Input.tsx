/**
 * Input Component
 * @description Search input component from Vakker design system with multiple states and icon styles
 * @example
 * ```tsx
 * import { Input } from '@ui/components';
 * import { Search } from '@ui/icons';
 * 
 * <Input 
 *   placeholder="Search..." 
 *   leftIcon={<Search />}
 *   iconStyle="simple"
 * />
 * 
 * <Input 
 *   placeholder="Search..." 
 *   leftIcon={<Search />}
 *   iconStyle="bordered"
 *   value={searchText}
 *   onChangeText={setSearchText}
 * />
 * ```
 */

import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { theme } from '../../tokens';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  /**
   * Placeholder text
   */
  placeholder?: string;
  
  /**
   * Left side icon
   */
  leftIcon?: React.ReactNode;
  
  /**
   * Right side icon
   */
  rightIcon?: React.ReactNode;
  
  /**
   * Whether to show the left icon
   */
  showLeftIcon?: boolean;
  
  /**
   * Whether to show the right icon
   */
  showRightIcon?: boolean;
  
  /**
   * Icon style variant
   */
  iconStyle?: 'simple' | 'bordered';
  
  /**
   * Input state
   */
  state?: 'default' | 'selected' | 'typing' | 'filled';
  
  /**
   * Custom container style
   */
  containerStyle?: ViewStyle;
  
  /**
   * Custom input style
   */
  style?: ViewStyle;
}

export function Input({
  placeholder = 'Placeholder',
  leftIcon,
  rightIcon,
  showLeftIcon = true,
  showRightIcon = false,
  iconStyle = 'simple',
  state: controlledState,
  containerStyle,
  style,
  value,
  onFocus,
  onBlur,
  onChangeText,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasText, setHasText] = useState(Boolean(value));

  // Determine current state
  const currentState = controlledState || 
    (hasText ? 'filled' : 
     isFocused ? 'typing' : 'default');

  const handleFocus = (e: any) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const handleChangeText = (text: string) => {
    setHasText(text.length > 0);
    onChangeText?.(text);
  };

  const containerStyles = [
    styles.container,
    containerStyle,
  ];

  const contentStyles = [
    styles.content,
  ];

  const textInputStyles = [
    styles.textInput,
    styles[`${currentState}Text`],
    style,
  ];

  const leftIconContainerStyles = [
    iconStyle === 'bordered' ? styles.iconBordered : styles.iconSimple,
  ];

  return (
    <View style={containerStyles}>
      <View style={contentStyles}>
        {showLeftIcon && leftIcon && (
          <View style={leftIconContainerStyles}>
            {leftIcon}
          </View>
        )}
        
        <TextInput
          style={textInputStyles}
          placeholder={placeholder}
          placeholderTextColor={getPlaceholderColor(currentState)}
          value={value}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChangeText={handleChangeText}
          {...props}
        />
        
        {showRightIcon && rightIcon && (
          <View style={leftIconContainerStyles}>
            {rightIcon}
          </View>
        )}
      </View>
    </View>
  );
}

function getPlaceholderColor(state: string): string {
  switch (state) {
    case 'typing':
    case 'filled':
      return theme.colors.white;
    default:
      return theme.colors.gray[400]; // #ADAEBC
  }
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: theme.colors.gray[800],
    borderRadius: theme.radius.lg,
    minHeight: 48,
  },
  
  textInput: {
    flex: 1,
    fontFamily: theme.typography.fontFamily.inter,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.normal,
    lineHeight: 20,
    color: theme.colors.gray[400],
    padding: 0, // Remove default padding
  },
  
  // Icon containers
  iconSimple: {
    // No additional styling for simple icons
  },
  
  iconBordered: {
    width: 24,
    height: 24,
    borderRadius: theme.radius.circle,
    backgroundColor: theme.colors.primary['20'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Text colors for different states
  defaultText: {
    color: theme.colors.gray[400], // #ADAEBC
  },
  
  selectedText: {
    color: theme.colors.gray[400], // #ADAEBC (same as default in design)
  },
  
  typingText: {
    color: theme.colors.white,
  },
  
  filledText: {
    color: theme.colors.white,
  },
});
