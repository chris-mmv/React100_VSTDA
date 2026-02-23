import "./App.css";
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import {
  addTodoToDb,
  updateTodoInDb,
  deleteTodoFromDb,
  toggleTodoComplete,
  subscribeToTodos,
} from "./firebase";

function App() {
  const [todos, setTodos] = useState([]);
  const [sortBy, setSortBy] = useState("none");
  const [showCompleted, setShowCompleted] = useState(false);
  const [sortDirection, setSortDirection] = useState("asc");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Subscribe to real-time updates from Firestore
  useEffect(() => {
    const unsubscribe = subscribeToTodos((firestoreTodos) => {
      // Add isEditing property for UI state
      const todosWithEditingState = firestoreTodos.map((todo) => ({
        ...todo,
        isEditing: editingId === todo.id,
      }));
      setTodos(todosWithEditingState);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [editingId]);

  const addTodo = async (text, priority, completionDate = null) => {
    try {
      await addTodoToDb(text, priority, completionDate);
    } catch (error) {
      alert("Error adding todo. Please try again.");
    }
  };

  const updateTodo = async (id, text, priority, completionDate = null) => {
    try {
      await updateTodoInDb(id, text, priority, completionDate);
      setEditingId(null);
    } catch (error) {
      alert("Error updating todo. Please try again.");
    }
  };

  const deleteTodo = async (id) => {
    try {
      await deleteTodoFromDb(id);
    } catch (error) {
      alert("Error deleting todo. Please try again.");
    }
  };

  const toggleEdit = (id) => {
    setEditingId(editingId === id ? null : id);
  };

  const toggleComplete = async (id) => {
    try {
      const todo = todos.find((t) => t.id === id);
      if (todo) {
        await toggleTodoComplete(id, todo.completed);
      }
    } catch (error) {
      alert("Error updating todo. Please try again.");
    }
  };

  // compute displayed/sorted todos
  let displayedTodos = todos.filter((t) =>
    showCompleted ? true : !t.completed,
  );
  if (sortBy === "priority") {
    displayedTodos.sort((a, b) => Number(a.priority) - Number(b.priority));
  } else if (sortBy === "date") {
    displayedTodos.sort((a, b) => {
      if (!a.completionDate && !b.completionDate) return 0;
      if (!a.completionDate) return 1;
      if (!b.completionDate) return -1;
      return new Date(a.completionDate) - new Date(b.completionDate);
    });
  }
  if (sortDirection === "desc") {
    displayedTodos.reverse();
  }

  return (
    <div className="app-container">
      <h1>Very Simple Todo App</h1>
      <p className="subtitle">Track all of the things.</p>

      <div className="main-content">
        <div className="form-section">
          <TodoForm addTodo={addTodo} />
        </div>

        <div className="todo-section">
          <h2>View Todos</h2>

          <div className="sort-controls">
            <div className="sort-by-toggle" role="tablist" aria-label="Sort by">
              <button
                data-testid="sort-none"
                type="button"
                className={`toggle-btn ${sortBy === "none" ? "active" : ""}`}
                onClick={() => setSortBy("none")}
              >
                None
              </button>
              <button
                data-testid="sort-priority"
                type="button"
                className={`toggle-btn ${sortBy === "priority" ? "active" : ""}`}
                onClick={() => setSortBy("priority")}
              >
                Priority
              </button>
              <button
                data-testid="sort-date"
                type="button"
                className={`toggle-btn ${sortBy === "date" ? "active" : ""}`}
                onClick={() => setSortBy("date")}
              >
                Date
              </button>
            </div>

            <div className="show-completed-toggle">
              <button
                data-testid="toggle-show-completed"
                type="button"
                className={`toggle-btn ${showCompleted ? "active" : ""}`}
                onClick={() => setShowCompleted((s) => !s)}
              >
                {showCompleted ? "Hide Completed" : "Show Completed"}
              </button>
            </div>

            <div className="sort-direction-toggle">
              <button
                data-testid="sort-direction"
                type="button"
                className="toggle-btn"
                onClick={() =>
                  setSortDirection((s) => (s === "asc" ? "desc" : "asc"))
                }
              >
                {sortDirection === "asc" ? "Ascending" : "Descending"}
              </button>
            </div>
          </div>

          <TodoList
            todos={displayedTodos}
            updateTodo={updateTodo}
            deleteTodo={deleteTodo}
            toggleEdit={toggleEdit}
            toggleComplete={toggleComplete}
          />
          {loading && <p className="loading-message">Loading todos...</p>}
        </div>
      </div>
    </div>
  );
}

export default App;
