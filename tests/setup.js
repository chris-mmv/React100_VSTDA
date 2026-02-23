import { afterEach, beforeEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

let mockTodos = [];
let callback = null;

// Mock Firebase module
vi.mock("../src/firebase.js", () => {
  return {
    db: {},
    addTodoToDb: vi.fn(async (text, priority, completionDate) => {
      const newTodo = {
        id: Date.now().toString(),
        text,
        priority,
        completionDate,
        completed: false,
        createdAt: new Date(),
      };
      mockTodos.push(newTodo);
      if (callback) callback([...mockTodos]);
      return newTodo.id;
    }),
    updateTodoInDb: vi.fn(async (id, text, priority, completionDate) => {
      mockTodos = mockTodos.map((todo) =>
        todo.id === id
          ? { ...todo, text, priority, completionDate, updatedAt: new Date() }
          : todo,
      );
      if (callback) callback([...mockTodos]);
    }),
    deleteTodoFromDb: vi.fn(async (id) => {
      mockTodos = mockTodos.filter((todo) => todo.id !== id);
      if (callback) callback([...mockTodos]);
    }),
    toggleTodoComplete: vi.fn(async (id, completed) => {
      mockTodos = mockTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !completed, updatedAt: new Date() }
          : todo,
      );
      if (callback) callback([...mockTodos]);
    }),
    subscribeToTodos: vi.fn((cb) => {
      callback = cb;
      cb([...mockTodos]);
      return () => {
        callback = null;
      };
    }),
  };
});

// Reset mock state before each test
beforeEach(() => {
  mockTodos = [];
  callback = null;
  vi.clearAllMocks();
});

// runs a clean after each test case (e.g. clearing jsdom)
afterEach(() => {
  cleanup();
});
