/**
 * UI Library Test Page
 * Simple test to verify the Vakker UI library is working correctly
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { 
  theme, 
  Search, 
  User, 
  AddUser, 
  Call, 
  Briefcase, 
  Location,
  Group,
  ChevronRight,
  Calendar,
  ArrowLeft,
  Add,
  Clock,
  Lock,
  Close,
  Email,
  ContactCard,
  Pencil,
  ThreeDotsVertical
} from '@ui';

export default function UITestPage() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Vakker UI Library Test</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Design Tokens</Text>
        <View style={[styles.colorBox, { backgroundColor: theme.colors.primary.main }]}>
          <Text style={styles.colorText}>Primary</Text>
        </View>
        <View style={[styles.colorBox, { backgroundColor: theme.colors.success.main }]}>
          <Text style={styles.colorText}>Success</Text>
        </View>
        <Text style={styles.tokenText}>Spacing: {theme.spacing[4]}px</Text>
        <Text style={styles.tokenText}>Radius: {theme.radius.lg}px</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Icons</Text>
        <View style={styles.iconGrid}>
          <Search size={24} color={theme.colors.primary.main} />
          <User size={24} color={theme.colors.primary.main} />
          <AddUser size={24} color={theme.colors.primary.main} />
          <Call size={24} color={theme.colors.primary.main} />
          <Briefcase size={24} color={theme.colors.primary.main} />
          <Location size={24} color={theme.colors.primary.main} />
          <Group size={24} color={theme.colors.primary.main} />
          <ChevronRight size={24} color={theme.colors.primary.main} />
          <Calendar size={24} color={theme.colors.primary.main} />
          <ArrowLeft size={24} color={theme.colors.primary.main} />
          <Add size={24} color={theme.colors.primary.main} />
          <Clock size={24} color={theme.colors.primary.main} />
          <Lock size={24} color={theme.colors.primary.main} />
          <Close size={24} color={theme.colors.primary.main} />
          <Email size={24} color={theme.colors.primary.main} />
          <ContactCard size={24} color={theme.colors.primary.main} />
          <Pencil size={24} color={theme.colors.primary.main} />
          <ThreeDotsVertical size={24} color={theme.colors.primary.main} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing[4],
    backgroundColor: theme.colors.background.primary,
  },
  title: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[6],
    textAlign: 'center',
  },
  section: {
    marginBottom: theme.spacing[8],
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  colorBox: {
    height: 60,
    borderRadius: theme.radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing[2],
  },
  colorText: {
    color: 'white',
    fontWeight: theme.typography.fontWeight.semibold,
  },
  tokenText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[1],
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[4],
  },
});
