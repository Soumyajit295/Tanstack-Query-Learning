import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { createTodo, getSingleTodo, updateTodo } from "../services/todo.service";
import toast from "react-hot-toast";
import type { Todo } from "../types/todoInterface";

interface TodoFormProps {
  mode: 'add' | 'edit';
  onClose: () => void;
  onSuccess: () => void;
  todoId?: number | null;
}

interface FormInput {
  title: string;
  description: string;
  isCompleted: boolean;
}

const TodoForm: React.FC<TodoFormProps> = ({ mode, onClose, onSuccess, todoId }) => {
  const [formData, setFormData] = useState<FormInput>({
    title: "",
    description: "",
    isCompleted: false
  });

  const { data, isLoading, isError } = useQuery<Todo>({
    queryKey: ["todo", todoId],
    queryFn: () => getSingleTodo(todoId as number),
    enabled: mode === "edit" && !!todoId,
  });

  useEffect(() => {
    if (mode === "add") {
      setFormData({ title: "", description: "", isCompleted: false });
    } else if (data) {
      setFormData({ title: data.title, description: data.description, isCompleted: data.isCompleted });
    }
  }, [mode, data]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (mode === "edit" && todoId !== null && todoId !== undefined) {
        await updateTodo(todoId, formData);
        toast.success("Todo updated successfully");
      } else {
        await createTodo({...formData,isCompleted: false});
        toast.success("Todo added successfully");
      }
      onSuccess(); // refresh list
      onClose();   // close popup
    } catch (error) {
      toast.error(mode === "edit" ? "Failed to update todo" : "Failed to add todo");
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load todo</p>;

  return (
    <form
      onSubmit={handleFormSubmit}
      className="w-1/2 border rounded-lg bg-slate-100 m-auto p-6 flex flex-col gap-4"
    >
      <div className="w-full text-center p-2 font-semibold">
        {mode === "edit" ? "Update Todo" : "Add New Todo"}
      </div>

      <div className="flex items-center gap-4">
        <label htmlFor="title" className="w-32 text-right font-medium">
          Todo Title
        </label>
        <input
          id="title"
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

      <div className="flex items-center gap-4">
        <label htmlFor="description" className="w-32 text-right font-medium">
          Todo Description
        </label>
        <input
          id="description"
          type="text"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

     {mode === "edit" && (
        <div className="flex items-center gap-4">
            <label htmlFor="isCompleted" className="w-32 text-right font-medium">
            Todo Status
            </label>
            <select
            id="isCompleted"
            value={formData.isCompleted ? "true" : "false"}
            onChange={(e) =>
                setFormData({ ...formData, isCompleted: e.target.value === "true" })
            }
            className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            >
            <option value="true">True</option>
            <option value="false">False</option>
            </select>
        </div>
    )}
      <div className="flex justify-end gap-3 pt-4">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded shadow"
        >
          {mode === "edit" ? "Update" : "Add"}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-400 hover:bg-gray-500 text-white px-5 py-2 rounded shadow"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
