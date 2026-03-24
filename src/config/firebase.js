import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore, collection } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyA_VFC0nXSeEM_-aMd0ADkklunfK92Mf3Q',
  authDomain: 'todo-a597d.firebaseapp.com',
  projectId: 'todo-a597d',
  storageBucket: 'todo-a597d.firebasestorage.app',
  messagingSenderId: '87249323231',
  appId: '1:87249323231:web:bce2bc5d32605d9e82556a',
  measurementId: 'G-7R96HWMMYC',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
export const db = getFirestore(app);

// Helper: returns the tasks sub-collection ref for a given user
export const tasksCollection = (userId) =>
  collection(db, 'users', userId, 'tasks');
