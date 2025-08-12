import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { deleteTodo, getTodos } from '../services/todo.service';
import { useNavigate } from 'react-router-dom';
import TodoForm from './TodoForm';
import toast from 'react-hot-toast';
import type { Todo } from '../types/todoInterface';

export const Todos = () => {
  const navigate = useNavigate()
  const [formOpen,setFormOpen] = useState<boolean>(false)
  const [editableTodo,setEditableTodo] = useState<Todo | null>(null)

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
    staleTime: 20000
  });

  if (isLoading) return <div className="text-center text-gray-500">Loading todos...</div>;
  if (isError) return <div className="text-center text-red-500">Error loading todos</div>;

  const onSuccess = async()=>{
    setFormOpen(false)
    setEditableTodo(null)
    await refetch()
  }

  const onEditClick = async(todo: Todo)=>{
    setEditableTodo(todo)
    setFormOpen(true)
  }

  const onDeleteClick = async(todoId: number)=>{
    try{  
      await deleteTodo(todoId)
      toast.success("Todo Deleted successfully")
      await refetch()
    }
    catch(err){
      toast.error("Failed to delete todo")
    }
  }

  return (
    <>
    <button onClick={()=>setFormOpen(true)} className='bg-blue-500 text-white p-2 rounded-lg mb-5'>Add new Todo</button>
    {
      formOpen ? (
      <TodoForm mode={editableTodo ? 'edit' : 'add'} onClose={()=>setFormOpen(false)} onSuccess={onSuccess} todoId={editableTodo ? editableTodo.id : null}/>
      ) : (
        <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Todos</h2>
      <div className="space-y-4">
        {data?.map((todo) => (
          <div
            onClick={()=>navigate(`/todo/${todo.id}`)}
            key={todo.id}
            className={`p-4 rounded-lg shadow flex justify-between items-start ${
              todo.isCompleted ? 'bg-green-300 border border-green-300' : 'bg-white border'
            }`}
          >
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">{todo.title}</h3>
              <p className="text-gray-600">{todo.description}</p>
            </div>
            <div className="flex gap-2">
              <button 
              onClick={(e)=>{
                e.stopPropagation()
                onEditClick(todo)
              }}
              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                Edit
              </button>
              <button
              onClick={(e)=>{
                e.stopPropagation()
                onDeleteClick(todo.id)
              }}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
      )
    }
    </>
  );
};
