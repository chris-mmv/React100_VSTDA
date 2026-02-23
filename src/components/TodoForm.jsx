import { useState } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("2");
  const [completionDate, setCompletionDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addTodo(text, priority, completionDate || null);
      setText("");
      setPriority("2");
      setCompletionDate("");
    }
  };

  return (
    <div className="form-card">
      <h2>Add New Todo</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="todo-text">I want to..</label>
          <textarea
            id="todo-text"
            data-testid="create-todo-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter a new todo..."
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="todo-priority">How much of a priority is this?</label>
          <select
            id="todo-priority"
            data-testid="create-todo-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="1">High</option>
            <option value="2">Medium</option>
            <option value="3">Low</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="todo-date">Completion Date (Optional)</label>
          <input
            type="date"
            id="todo-date"
            value={completionDate}
            onChange={(e) => setCompletionDate(e.target.value)}
            className="date-input"
          />
        </div>

        <button type="submit" data-testid="create-todo" className="submit-btn">
          Add Todo
        </button>
      </form>
    </div>
  );
}

export default TodoForm;
