import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  Timestamp,
} from "firebase/firestore";

// TODO: Add your Firebase credentials here
// Get these from Firebase Console -> Project Settings
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

console.log("Firebase initialized with project:", firebaseConfig.projectId);

// Firestore operations
export const addTodoToDb = async (text, priority, completionDate = null) => {
  try {
    const docRef = await addDoc(collection(db, "todos"), {
      text,
      priority,
      completionDate,
      completed: false,
      createdAt: Timestamp.now(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding todo: ", error);
    throw error;
  }
};

export const updateTodoInDb = async (
  id,
  text,
  priority,
  completionDate = null,
) => {
  try {
    const todoRef = doc(db, "todos", id);
    await updateDoc(todoRef, {
      text,
      priority,
      completionDate,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error("Error updating todo: ", error);
    throw error;
  }
};

export const deleteTodoFromDb = async (id) => {
  try {
    await deleteDoc(doc(db, "todos", id));
  } catch (error) {
    console.error("Error deleting todo: ", error);
    throw error;
  }
};

export const toggleTodoComplete = async (id, completed) => {
  try {
    const todoRef = doc(db, "todos", id);
    await updateDoc(todoRef, {
      completed: !completed,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error("Error toggling todo: ", error);
    throw error;
  }
};

export const subscribeToTodos = (callback) => {
  try {
    const todosRef = collection(db, "todos");
    const q = query(todosRef, orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const todos = [];
        querySnapshot.forEach((docSnap) => {
          todos.push({
            id: docSnap.id,
            ...docSnap.data(),
          });
        });
        console.log("Loaded todos from Firestore:", todos.length);
        callback(todos);
      },
      (error) => {
        console.error("Error in Firestore listener:", error);
      },
    );
    return unsubscribe;
  } catch (error) {
    console.error("Error subscribing to todos: ", error);
    throw error;
  }
};
