import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const todoContext = useContext(TodoContext);
  if (!todoContext) return null;

  const { todos, toggleTodo, deleteTodo } = todoContext;

  return (
    <ul className="bg-white rounded overflow-hidden w-full max-w-md">
      {todos.length === 0 && <p className="p-4 text-gray-900">No todos yet!</p>}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      ))}
    </ul>
  );
}
