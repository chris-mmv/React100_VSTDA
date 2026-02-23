import TodoItem from "./TodoItem";

function TodoList({
  todos,
  updateTodo,
  deleteTodo,
  toggleEdit,
  toggleComplete,
}) {
  if (todos.length === 0) {
    return <p className="no-todos">No todos yet. Add one to get started!</p>;
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          updateTodo={updateTodo}
          deleteTodo={deleteTodo}
          toggleEdit={toggleEdit}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  );
}

export default TodoList;
