import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock } from '../../icons';
import { theme } from '../../tokens';

type Props = {
  text: string;
};

export function InfoCard({ text }: Props) {
  return (
    <View style={styles.container}>
      <Clock width={20} height={20} />
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.gray[700],
    backgroundColor: theme.colors['gray'][900],
    gap: 8,
  } as any,
  text: {
    color: theme.colors.white,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
    textAlign: 'center',
    flex: 1,
  },
});
