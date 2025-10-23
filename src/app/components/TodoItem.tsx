import router from "next/router";
import { Todo } from "../types";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useRouter } from "next/navigation"; 


type Props = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete }: Props) {
  const router = useRouter();
  const MySwal = withReactContent(Swal);

  // Confirmation before editing
  const handleEditClick = async () => {
    const result = await MySwal.fire({
      title: "Are you sure?",
      text: "Do you want to edit this todo?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, edit it!",
      cancelButtonText: "No, cancel",
      allowOutsideClick: false,
      allowEscapeKey: false,
        showCloseButton: true,
    });

    if (result.isConfirmed) {
      router.push(`/todos/${todo.id}`);
    }
  };
const handleDeleteClick = async () => {
  const result = await MySwal.fire({
    title: "Are you sure?",
    text: "This action will permanently delete this todo.",
    icon: "error",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel",
    allowOutsideClick: false,
    allowEscapeKey: false,
    showCloseButton: true,
    reverseButtons: true, 
  });

  if (result.isConfirmed) {
    onDelete(todo.id);
    await MySwal.fire({
      title: "Deleted!",
      text: "Your todo has been deleted successfully.",
      icon: "success",
      timer: 1800,
      showConfirmButton: false,
    });
    router.push("/"); 
  }
};

  return (
    <li className="flex justify-between items-center p-3 border-b hover:bg-gray-100 transition rounded">
      <div className="flex flex-col gap-1 flex-1">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="w-4 h-4"
          />
          <span className={todo.completed ? "line-through text-gray-500" : "font-bold"}>
            {todo.title}
          </span>
        </div>
        <p className="text-gray-700 text-sm">{todo.description}</p>
        <span className="text-xs text-gray-500 select-all">ID: {todo.id}</span>
        <span
          className={`w-max inline-block px-3 py-1 text-xs font-medium rounded-full ${
            todo.completed ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {todo.completed ? "Complete" : "Incomplete"}
        </span>
      </div>

      <div className="flex flex-col gap-2 ml-2">
        <button
          onClick={handleEditClick}
          className="text-white px-4 py-2 bg-green-600 rounded-sm hover:bg-green-700"
        >
          Edit
        </button>
        <button
           onClick={handleDeleteClick}
          className="text-white px-4 py-2 bg-red-600 rounded-sm hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
