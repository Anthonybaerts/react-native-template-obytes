import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../tokens';

type Props = {
  label?: string;
  time: string;
  selected?: boolean;
};

export function HourSelector({ label = 'Start Time', time, selected = false }: Props) {
  return (
    <View style={[styles.container, selected ? styles.selected : null]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: theme.colors.gray[700],
    backgroundColor: theme.colors.gray[900],
  },
  selected: {
    borderColor: theme.colors.primary['40'] ?? theme.colors.primary.main,
  },
  label: {
    color: theme.colors.gray['500'],
    fontSize: 12,
    marginBottom: 6,
  },
  time: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
});
