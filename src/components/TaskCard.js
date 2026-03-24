// Individual task card with swipe-to-delete, priority badge, and deadline label.

import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
} from 'react-native';
import { deadlineLabel } from '../utils/taskSorter';

// Color mappings for priority and category
const PRIORITY_COLORS = {
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#22C55E',
};

const CATEGORY_ICONS = {
  work: '💼',
  personal: '🏠',
  health: '💪',
  finance: '💰',
  other: '📌',
};

const CATEGORY_COLORS = {
  work: '#3B82F6',
  personal: '#8B5CF6',
  health: '#10B981',
  finance: '#F59E0B',
  other: '#6B7280',
};

const TaskCard = ({ task, onToggle, onDelete }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const { label: deadlineLbl, urgent } = deadlineLabel(task.deadline);

  const handleDelete = () => {
    Alert.alert('Delete Task', `Delete "${task.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: onDelete },
    ]);
  };

  const handlePressIn = () =>
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();

  const handlePressOut = () =>
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();

  return (
    <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
      {/* Priority stripe on left edge */}
      <View
        style={[
          styles.priorityStripe,
          { backgroundColor: PRIORITY_COLORS[task.priority] },
        ]}
      />

      {/* Checkbox */}
      <TouchableOpacity
        onPress={onToggle}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.checkbox}
        activeOpacity={0.8}>
        <View
          style={[
            styles.checkCircle,
            task.completed && styles.checkCircleActive,
          ]}>
          {task.completed && <Text style={styles.checkMark}>✓</Text>}
        </View>
      </TouchableOpacity>

      {/* Task details */}
      <View style={styles.body}>
        <View style={styles.topRow}>
          {/* Category badge */}
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: CATEGORY_COLORS[task.category] + '22' },
            ]}>
            <Text style={styles.categoryIcon}>
              {CATEGORY_ICONS[task.category]}
            </Text>
            <Text
              style={[
                styles.categoryText,
                { color: CATEGORY_COLORS[task.category] },
              ]}>
              {task.category.charAt(0).toUpperCase() + task.category.slice(1)}
            </Text>
          </View>

          {/* Priority badge */}
          <View
            style={[
              styles.priorityBadge,
              { backgroundColor: PRIORITY_COLORS[task.priority] + '22' },
            ]}>
            <Text
              style={[
                styles.priorityText,
                { color: PRIORITY_COLORS[task.priority] },
              ]}>
              {task.priority.toUpperCase()}
            </Text>
          </View>
        </View>

        {/* Title */}
        <Text
          style={[styles.title, task.completed && styles.titleCompleted]}
          numberOfLines={1}>
          {task.title}
        </Text>

        {/* Description */}
        {task.description ? (
          <Text style={styles.description} numberOfLines={2}>
            {task.description}
          </Text>
        ) : null}

        {/* Footer: deadline */}
        <View style={styles.footer}>
          <Text style={[styles.deadline, urgent && styles.deadlineUrgent]}>
            📅 {deadlineLbl}
          </Text>
          {task.completed && task.completedAt && (
            <Text style={styles.completedLabel}>✅ Done</Text>
          )}
        </View>
      </View>

      {/* Delete button */}
      <TouchableOpacity onPress={handleDelete} style={styles.deleteBtn}>
        <Text style={styles.deleteIcon}>🗑</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#2A2A45',
    overflow: 'hidden',
    alignItems: 'flex-start',
    paddingVertical: 14,
    paddingRight: 12,
  },
  priorityStripe: {
    width: 4,
    alignSelf: 'stretch',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    marginRight: 12,
  },
  checkbox: {
    paddingTop: 2,
    paddingRight: 12,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#4A4A6A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkCircleActive: {
    backgroundColor: '#7C3AED',
    borderColor: '#7C3AED',
  },
  checkMark: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
  },
  body: { flex: 1, gap: 6 },
  topRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    gap: 4,
  },
  categoryIcon: { fontSize: 11 },
  categoryText: { fontSize: 11, fontWeight: '700' },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  priorityText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  title: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  titleCompleted: {
    color: '#5A5A7A',
    textDecorationLine: 'line-through',
  },
  description: {
    color: '#7070A0',
    fontSize: 13,
    lineHeight: 18,
  },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  deadline: { color: '#7070A0', fontSize: 12 },
  deadlineUrgent: { color: '#EF4444' },
  completedLabel: { color: '#22C55E', fontSize: 12 },
  deleteBtn: {
    padding: 6,
    marginTop: 2,
  },
  deleteIcon: { fontSize: 16 },
});

export default TaskCard;
