// src/context/TaskContext.js
// Manages task state with Firestore as the backend.
// Uses useReducer for predictable state transitions.

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
} from 'react';
import {
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, tasksCollection } from '../config/firebase';
import { useAuth } from './AuthContext';
import { sortTasks } from '../utils/taskSorter';

import { Alert } from 'react-native';

// ─── Reducer ────────────────────────────────────────────────────────────────

const initialState = {
  tasks: [],
  filter: 'all',
  sort: 'smart',
  categoryFilter: 'all',
  loading: false,
  error: null,
};

function taskReducer(state, action) {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.id ? action.payload : t,
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload),
      };
    case 'SET_FILTER':
      return { ...state, filter: action.payload };
    case 'SET_SORT':
      return { ...state, sort: action.payload };
    case 'SET_CATEGORY_FILTER':
      return { ...state, categoryFilter: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────────────────

const TaskContext = createContext(undefined);

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const { user } = useAuth();

  // ── Subscribe to Firestore tasks in real-time ──────────────────────────────
  useEffect(() => {
    if (!user) {
      dispatch({ type: 'SET_TASKS', payload: [] });
      return;
    }

    dispatch({ type: 'SET_LOADING', payload: true });

    const q = query(tasksCollection(user.uid), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
        snapshot => {
          const tasks = snapshot.docs.map(d => ({
            ...d.data(),
            id: d.id,
          }));
          dispatch({ type: 'SET_TASKS', payload: tasks });
          dispatch({ type: 'SET_LOADING', payload: false });
        },
        err => {
          console.error("Firestore snapshot error:", err);
          Alert.alert("Database Error", err.message);
          dispatch({ type: 'SET_ERROR', payload: err.message });
          dispatch({ type: 'SET_LOADING', payload: false });
        },
      );

    return unsubscribe;
  }, [user]);

  // ── Computed: filtered + sorted tasks ─────────────────────────────────────
  const visibleTasks = (() => {
    let tasks = [...state.tasks];

    // Filter by completion status
    if (state.filter === 'active') tasks = tasks.filter(t => !t.completed);
    if (state.filter === 'completed') tasks = tasks.filter(t => t.completed);

    // Filter by category
    if (state.categoryFilter !== 'all')
      tasks = tasks.filter(t => t.category === state.categoryFilter);

    // Apply sort
    return sortTasks(tasks, state.sort);
  })();

  // ── Actions ───────────────────────────────────────────────────────────────

  const addTask = async (taskData) => {
    if (!user) return;
    try {
      const newTask = {
        ...taskData,
        userId: user.uid,
        createdAt: new Date().toISOString(),
        completed: false,
      };
      // Firestore auto-generates the document ID
      await addDoc(tasksCollection(user.uid), newTask);
    } catch (err) {
      console.error("Add task error:", err);
      Alert.alert("Failed to Add Task", err.message);
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  };

  const toggleTask = async (taskId) => {
    if (!user) return;
    const task = state.tasks.find(t => t.id === taskId);
    if (!task) return;

    try {
      const update = {
        completed: !task.completed,
        completedAt: !task.completed ? new Date().toISOString() : undefined,
      };
      const taskRef = doc(db, 'users', user.uid, 'tasks', taskId);
      await updateDoc(taskRef, update);
    } catch (err) {
      console.error("Toggle task error:", err);
      Alert.alert("Failed to Update Task", err.message);
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  };

  const deleteTask = async (taskId) => {
    if (!user) return;
    try {
      const taskRef = doc(db, 'users', user.uid, 'tasks', taskId);
      await deleteDoc(taskRef);
    } catch (err) {
      console.error("Delete task error:", err);
      Alert.alert("Failed to Delete Task", err.message);
      dispatch({ type: 'SET_ERROR', payload: err.message });
    }
  };

  const setFilter = (filter) =>
    dispatch({ type: 'SET_FILTER', payload: filter });

  const setSort = (sort) =>
    dispatch({ type: 'SET_SORT', payload: sort });

  const setCategoryFilter = (category) =>
    dispatch({ type: 'SET_CATEGORY_FILTER', payload: category });

  return (
    <TaskContext.Provider
      value={{
        state,
        visibleTasks,
        addTask,
        toggleTask,
        deleteTask,
        setFilter,
        setSort,
        setCategoryFilter,
      }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
};
