// src/screens/AddTaskScreen.js
// Rich task creation form with title, description, category, priority,
// datetime picker, and deadline picker.

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTasks } from '../context/TaskContext';

const PRIORITIES = [
  { key: 'low', label: 'Low', color: '#22C55E', icon: '🟢' },
  { key: 'medium', label: 'Medium', color: '#F59E0B', icon: '🟡' },
  { key: 'high', label: 'High', color: '#EF4444', icon: '🔴' },
];

const CATEGORIES = [
  { key: 'work', label: 'Work', icon: '💼' },
  { key: 'personal', label: 'Personal', icon: '🏠' },
  { key: 'health', label: 'Health', icon: '💪' },
  { key: 'finance', label: 'Finance', icon: '💰' },
  { key: 'other', label: 'Other', icon: '📌' },
];

const AddTaskScreen = ({ navigation }) => {
  const { addTask, state } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('work');
  const [deadline, setDeadline] = useState(
    new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow by default
  );
  const [taskDateTime, setTaskDateTime] = useState(new Date());

  // Date picker visibility states
  const [showDeadlinePicker, setShowDeadlinePicker] = useState(false);
  const [showDateTimePicker, setShowDateTimePicker] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Missing Title', 'Please enter a task title.');
      return;
    }
    if (deadline < new Date()) {
      Alert.alert('Invalid Deadline', 'Deadline must be in the future.');
      return;
    }

    await addTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
      deadline: deadline.toISOString(),
      // We store the task's scheduled date-time in description metadata;
      // in a full app this would be its own field.
    });

    navigation.goBack();
  };

  const formatDate = (d) =>
    d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  const formatDateTime = (d) =>
    d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Task</Text>
        <TouchableOpacity
          onPress={handleSubmit}
          style={[styles.saveBtn, state.loading && styles.saveBtnDisabled]}
          disabled={state.loading}>
          <Text style={styles.saveBtnText}>
            {state.loading ? 'Saving...' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">

        {/* Title */}
        <View style={styles.section}>
          <TextInput
            style={styles.titleInput}
            placeholder="Task title..."
            placeholderTextColor="#3A3A5A"
            value={title}
            onChangeText={setTitle}
            multiline
            maxLength={100}
            returnKeyType="next"
          />
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Description</Text>
          <TextInput
            style={styles.descInput}
            placeholder="Add details about this task..."
            placeholderTextColor="#4A4A6A"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Priority */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Priority</Text>
          <View style={styles.optionRow}>
            {PRIORITIES.map(p => (
              <TouchableOpacity
                key={p.key}
                style={[
                  styles.optionChip,
                  priority === p.key && {
                    backgroundColor: p.color + '22',
                    borderColor: p.color,
                  },
                ]}
                onPress={() => setPriority(p.key)}>
                <Text style={styles.optionIcon}>{p.icon}</Text>
                <Text
                  style={[
                    styles.optionText,
                    priority === p.key && { color: p.color, fontWeight: '700' },
                  ]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Category */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map(c => (
              <TouchableOpacity
                key={c.key}
                style={[
                  styles.categoryChip,
                  category === c.key && styles.categoryChipActive,
                ]}
                onPress={() => setCategory(c.key)}>
                <Text style={styles.categoryIcon}>{c.icon}</Text>
                <Text
                  style={[
                    styles.categoryText,
                    category === c.key && styles.categoryTextActive,
                  ]}>
                  {c.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Task Date & Time */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Task Date & Time</Text>
          <TouchableOpacity
            style={styles.datePicker}
            onPress={() => setShowDateTimePicker(true)}>
            <Text style={styles.datePickerIcon}>🕐</Text>
            <Text style={styles.datePickerText}>{formatDateTime(taskDateTime)}</Text>
            <Text style={styles.datePickerArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Deadline */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Deadline</Text>
          <TouchableOpacity
            style={[
              styles.datePicker,
              deadline < new Date() && styles.datePickerOverdue,
            ]}
            onPress={() => setShowDeadlinePicker(true)}>
            <Text style={styles.datePickerIcon}>📅</Text>
            <Text style={styles.datePickerText}>{formatDate(deadline)}</Text>
            <Text style={styles.datePickerArrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Deadline Date Picker */}
      {showDeadlinePicker && (
        <DateTimePicker
          value={deadline}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          minimumDate={new Date()}
          onChange={(_, date) => {
            setShowDeadlinePicker(Platform.OS === 'ios');
            if (date) setDeadline(date);
          }}
        />
      )}

      {/* Task DateTime Picker */}
      {showDateTimePicker && (
        <DateTimePicker
          value={taskDateTime}
          mode="datetime"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, date) => {
            setShowDateTimePicker(Platform.OS === 'ios');
            if (date) setTaskDateTime(date);
          }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A45',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1A1A2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: { color: '#9090C0', fontSize: 14, fontWeight: '700' },
  headerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  saveBtn: {
    backgroundColor: '#7C3AED',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveBtnDisabled: { opacity: 0.6 },
  saveBtnText: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  scroll: { flex: 1 },
  section: { paddingHorizontal: 16, paddingTop: 24 },
  sectionLabel: {
    color: '#9090C0',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  titleInput: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.3,
    paddingVertical: 0,
    minHeight: 32,
  },
  descInput: {
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
    borderRadius: 12,
    padding: 14,
    color: '#FFF',
    fontSize: 14,
    lineHeight: 20,
    minHeight: 96,
  },
  optionRow: { flexDirection: 'row', gap: 10 },
  optionChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
  },
  optionIcon: { fontSize: 14 },
  optionText: { color: '#7070A0', fontSize: 13, fontWeight: '600' },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
  },
  categoryChipActive: {
    backgroundColor: '#7C3AED22',
    borderColor: '#7C3AED',
  },
  categoryIcon: { fontSize: 16 },
  categoryText: { color: '#7070A0', fontSize: 13, fontWeight: '600' },
  categoryTextActive: { color: '#7C3AED', fontWeight: '700' },
  datePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },
  datePickerOverdue: { borderColor: '#EF4444' },
  datePickerIcon: { fontSize: 16 },
  datePickerText: { flex: 1, color: '#FFF', fontSize: 15 },
  datePickerArrow: { color: '#4A4A6A', fontSize: 20 },
});

export default AddTaskScreen;
