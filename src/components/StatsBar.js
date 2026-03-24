// src/components/StatsBar.js
// Shows task completion stats at the top of the Home screen.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StatsBar = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const active = total - completed;
  const overdue = tasks.filter(
    t => !t.completed && new Date(t.deadline) < new Date(),
  ).length;

  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={styles.container}>
      {/* Progress bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${pct}%` }]} />
      </View>
      <Text style={styles.progressLabel}>{pct}% complete</Text>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <StatPill label="Active" value={active} color="#7C3AED" />
        <StatPill label="Done" value={completed} color="#22C55E" />
        {overdue > 0 && (
          <StatPill label="Overdue" value={overdue} color="#EF4444" />
        )}
        <StatPill label="Total" value={total} color="#5A5A7A" />
      </View>
    </View>
  );
};

const StatPill = ({ label, value, color }) => (
  <View style={[styles.pill, { borderColor: color + '44' }]}>
    <Text style={[styles.pillValue, { color }]}>{value}</Text>
    <Text style={styles.pillLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingBottom: 8 },
  progressContainer: {
    height: 4,
    backgroundColor: '#2A2A45',
    borderRadius: 2,
    marginBottom: 6,
    overflow: 'hidden',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#7C3AED',
    borderRadius: 2,
  },
  progressLabel: { color: '#6B6B9A', fontSize: 12, marginBottom: 12 },
  statsRow: { flexDirection: 'row', gap: 8 },
  pill: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    alignItems: 'center',
  },
  pillValue: { fontSize: 20, fontWeight: '800' },
  pillLabel: { color: '#6B6B9A', fontSize: 11, marginTop: 2 },
});

export default StatsBar;
