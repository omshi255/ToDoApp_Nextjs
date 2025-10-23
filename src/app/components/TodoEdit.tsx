"use client";

import { useContext, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { TodoContext } from "../context/TodoContext";

export default function TodoEdit() {
  const todoContext = useContext(TodoContext);
  if (!todoContext) return <p>Loading...</p>; // safe check

  const { todos, editTodo } = todoContext;
  const params = useParams();
  const router = useRouter();

  const todoId = params.id!;
  const todo = todos.find((t) => t.id === todoId);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setDescription(todo.description);
    }
  }, [todo]);

  if (!todo) return <p className="p-4">Todo not found!</p>;

  const handleUpdate = () => {
    if (!title.trim()) return;
    editTodo(todo.id, title, description);
    router.push("/"); // redirect
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-600 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-6">Edit Todo</h1>
      <p className="mb-2 text-sm text-gray-500">ID: {todo.id}</p>

      <div className="flex flex-col w-full max-w-md gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex gap-2">
          <button
            onClick={handleUpdate}
            className="  bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow"
          >
            Update
          </button>
          <button
            onClick={() => router.push("/")}
            className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded shadow"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
