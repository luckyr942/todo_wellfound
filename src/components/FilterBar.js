import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Done' },
];

const SORTS = [
  { key: 'smart', label: '⚡ Smart' },
  { key: 'deadline', label: '📅 Deadline' },
  { key: 'priority', label: '🔥 Priority' },
  { key: 'created', label: '🕐 Newest' },
];

const CATEGORIES = [
  { key: 'all', icon: '🌐', label: 'All' },
  { key: 'work', icon: '💼', label: 'Work' },
  { key: 'personal', icon: '🏠', label: 'Personal' },
  { key: 'health', icon: '💪', label: 'Health' },
  { key: 'finance', icon: '💰', label: 'Finance' },
  { key: 'other', icon: '📌', label: 'Other' },
];

const FilterBar = ({
  filter,
  sort,
  categoryFilter,
  onFilterChange,
  onSortChange,
  onCategoryChange,
}) => (
  <View style={styles.container}>
    {/* Status filter */}
    <View style={styles.filterRow}>
      {FILTERS.map(f => (
        <TouchableOpacity
          key={f.key}
          style={[styles.chip, filter === f.key && styles.chipActive]}
          onPress={() => onFilterChange(f.key)}>
          <Text
            style={[styles.chipText, filter === f.key && styles.chipTextActive]}>
            {f.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>

    {/* Sort options */}
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollRow}>
      {SORTS.map(s => (
        <TouchableOpacity
          key={s.key}
          style={[styles.sortChip, sort === s.key && styles.sortChipActive]}
          onPress={() => onSortChange(s.key)}>
          <Text
            style={[
              styles.sortChipText,
              sort === s.key && styles.sortChipTextActive,
            ]}>
            {s.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>

    {/* Category filter */}
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollRow}>
      {CATEGORIES.map(c => (
        <TouchableOpacity
          key={c.key}
          style={[
            styles.catChip,
            categoryFilter === c.key && styles.catChipActive,
          ]}
          onPress={() => onCategoryChange(c.key)}>
          <Text style={styles.catIcon}>{c.icon}</Text>
          <Text
            style={[
              styles.catText,
              categoryFilter === c.key && styles.catTextActive,
            ]}>
            {c.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: { paddingVertical: 8 },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 8,
    marginBottom: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
  },
  chipActive: {
    backgroundColor: '#7C3AED',
    borderColor: '#7C3AED',
  },
  chipText: { color: '#7070A0', fontSize: 13, fontWeight: '600' },
  chipTextActive: { color: '#FFF' },
  scrollRow: { paddingHorizontal: 16, gap: 8, paddingBottom: 6 },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
  },
  sortChipActive: {
    backgroundColor: '#2563EB22',
    borderColor: '#2563EB',
  },
  sortChipText: { color: '#7070A0', fontSize: 12 },
  sortChipTextActive: { color: '#2563EB', fontWeight: '700' },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
  },
  catChipActive: {
    backgroundColor: '#7C3AED22',
    borderColor: '#7C3AED',
  },
  catIcon: { fontSize: 13 },
  catText: { color: '#7070A0', fontSize: 12 },
  catTextActive: { color: '#7C3AED', fontWeight: '700' },
});

export default FilterBar;
