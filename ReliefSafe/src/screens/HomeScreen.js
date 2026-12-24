import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme/colors';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.warningPlaceholder}>
        <Text style={styles.warningLabel}>Emergency Banner Placeholder</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>ReliefSafe Overview</Text>
        <Text style={styles.subtitle}>
          Overview &amp; quick emergency alerts for volunteers and coordinators.
        </Text>
        <Text style={styles.placeholder}>Screen content will be added next.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: 20,
    justifyContent: 'center',
  },
  warningPlaceholder: {
    backgroundColor: COLORS.amberLight,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.amber,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  warningLabel: {
    color: COLORS.amberDark,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  placeholder: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
});
