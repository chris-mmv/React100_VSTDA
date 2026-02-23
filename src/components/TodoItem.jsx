import EditForm from "./EditForm";

function TodoItem({
  todo,
  updateTodo,
  deleteTodo,
  toggleEdit,
  toggleComplete,
}) {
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

  if (todo.isEditing) {
    return (
      <EditForm todo={todo} updateTodo={updateTodo} toggleEdit={toggleEdit} />
    );
  }

  return (
    <div
      className={`todo-item ${getPriorityClass(todo.priority)}`}
      data-testid="todo-item"
    >
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo.id)}
          className="todo-checkbox"
        />
        <div className="todo-text-container">
          <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
            {todo.text}
          </span>
          {todo.completionDate && (
            <div className="completion-date">
              Due: {new Date(todo.completionDate).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>

      <div className="todo-actions">
        <a
          href="#"
          data-testid="edit-todo"
          onClick={(e) => {
            e.preventDefault();
            toggleEdit(todo.id);
          }}
          className="edit-link"
        >
          Edit
        </a>
        <a
          href="#"
          data-testid="delete-todo"
          onClick={(e) => {
            e.preventDefault();
            deleteTodo(todo.id);
          }}
          className="delete-link"
        >
          Delete
        </a>
      </div>
    </div>
  );
}

export default TodoItem;
