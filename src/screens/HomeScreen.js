// src/screens/HomeScreen.js
// Main dashboard: stats, filters, and task list.

import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';

const HomeScreen = ({ navigation }) => {
  const { user, signOut } = useAuth();
  const {
    state,
    visibleTasks,
    toggleTask,
    deleteTask,
    setFilter,
    setSort,
    setCategoryFilter,
  } = useTasks();

  const renderTask = ({ item }) => (
    <TaskCard
      task={item}
      onToggle={() => toggleTask(item.id)}
      onDelete={() => deleteTask(item.id)}
    />
  );

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>✨</Text>
      <Text style={styles.emptyTitle}>No tasks yet</Text>
      <Text style={styles.emptySubtitle}>
        {state.filter === 'completed'
          ? "You haven't completed any tasks."
          : 'Add your first task to get started.'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>
            Hello, {user?.displayName?.split(' ')[0] || 'there'} 👋
          </Text>
          <Text style={styles.headerTitle}>Your Tasks</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.signOutBtn}>
          <Text style={styles.signOutIcon}>⎋</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <StatsBar tasks={state.tasks} />

      {/* Filters */}
      <FilterBar
        filter={state.filter}
        sort={state.sort}
        categoryFilter={state.categoryFilter}
        onFilterChange={setFilter}
        onSortChange={setSort}
        onCategoryChange={setCategoryFilter}
      />

      {/* Task List */}
      {state.loading ? (
        <View style={styles.loadingCenter}>
          <ActivityIndicator size="large" color="#7C3AED" />
        </View>
      ) : (
        <FlatList
          data={visibleTasks}
          keyExtractor={item => item.id}
          renderItem={renderTask}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB — Add Task */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
        activeOpacity={0.85}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F0F1A' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 16,
  },
  greeting: { color: '#6B6B9A', fontSize: 14 },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 2,
  },
  signOutBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1A1A2E',
    borderWidth: 1,
    borderColor: '#2A2A45',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  signOutIcon: { fontSize: 18, color: '#9090C0' },
  listContent: { paddingBottom: 100 },
  emptyState: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 40,
  },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubtitle: { color: '#6B6B9A', fontSize: 14, textAlign: 'center', lineHeight: 20 },
  loadingCenter: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  fabIcon: { color: '#FFF', fontSize: 30, fontWeight: '300', lineHeight: 32 },
});

export default HomeScreen;
