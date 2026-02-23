import { useState } from "react";

function EditForm({ todo, updateTodo, toggleEdit }) {
  const [text, setText] = useState(todo.text);
  const [priority, setPriority] = useState(todo.priority);
  const [completionDate, setCompletionDate] = useState(
    todo.completionDate || "",
  );

  const getPriorityClass = (priority) => {
    switch (priority.toString()) {
      case "1":
        return "priority-high";
      case "2":
        return "priority-medium";
      case "3":
        return "priority-low";
      default:
        return "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      updateTodo(todo.id, text, priority, completionDate || null);
    }
  };

  const handleCancel = (e) => {
    e.preventDefault();
    toggleEdit(todo.id);
  };

  return (
    <div className={`edit-form ${getPriorityClass(priority)}`}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor={`edit-text-${todo.id}`}>Description</label>
          <textarea
            id={`edit-text-${todo.id}`}
            data-testid="update-todo-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor={`edit-priority-${todo.id}`}>Priority</label>
          <select
            id={`edit-priority-${todo.id}`}
            data-testid="update-todo-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="1">High</option>
            <option value="2">Medium</option>
            <option value="3">Low</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor={`edit-date-${todo.id}`}>
            Completion Date (Optional)
          </label>
          <input
            type="date"
            id={`edit-date-${todo.id}`}
            value={completionDate}
            onChange={(e) => setCompletionDate(e.target.value)}
            className="date-input"
          />
        </div>

        <div className="form-actions">
          <button type="submit" data-testid="update-todo" className="save-btn">
            Save
          </button>
          <button type="button" onClick={handleCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditForm;
