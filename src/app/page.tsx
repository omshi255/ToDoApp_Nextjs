"use client";

import { useContext } from "react";
import { TodoContext } from "./context/TodoContext";
import TodoList from "./components/TodoList";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";


const TodoSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .required("Title is required"),
  description: Yup.string()
    .min(5, "Description must be at least 5 characters")
    .required("Description is required"),
});

export default function Page() {
  return <TodoApp />;
}

function TodoApp() {
  const todoContext = useContext(TodoContext);
  if (!todoContext) return null;

  const { addTodo } = todoContext;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-700 flex flex-col items-center justify-center p-4">
      <h1 className="text-3xl font-bold mb-6">Todo App</h1>

     
      <Formik
        initialValues={{ title: "", description: "" }}
        validationSchema={TodoSchema}
        onSubmit={(values, { resetForm }) => {
          addTodo(values.title, values.description);
          resetForm(); 
        }}
      >
        {() => (
          <Form className="flex flex-col mb-4 w-full max-w-md gap-2">
            <Field
              type="text"
              name="title"
              placeholder="Todo title"
              className="p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ErrorMessage
              name="title"
              component="div"
              className="text-xs text-red-600"
            />

            <Field
              as="textarea"
              name="description"
              placeholder="Todo description"
              className="p-2 border rounded shadow focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <ErrorMessage
              name="description"
              component="div"
              className="text-xs text-red-600"
            />

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
            >
              Add Todo
            </button>
          </Form>
        )}
      </Formik>

   
      <TodoList />
    </div>
  );
}
