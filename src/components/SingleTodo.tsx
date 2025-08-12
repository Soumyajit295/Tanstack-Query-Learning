import { useQuery } from '@tanstack/react-query'
import { useParams, useNavigate } from 'react-router-dom'
import { getSingleTodo } from '../services/todo.service'

const SingleTodo = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { data, isLoading, isError } = useQuery({
    queryKey: ['todo', id],
    queryFn: () => getSingleTodo(Number(id)),
    enabled: !!id
  })

  if (isLoading) {
    return <div className="text-center text-gray-500 mt-10">Loading todo...</div>
  }

  if (isError) {
    return <div className="text-center text-red-500 mt-10">Error loading todo</div>
  }

  if (!data) {
    return <div className="text-center text-gray-500 mt-10">Todo not found</div>
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg border">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">{data.title}</h2>
      <p className="text-gray-600 mb-6">{data.description}</p>

      <div className="flex items-center justify-between">
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            data.isCompleted ? 'bg-green-200 text-green-800' : 'bg-yellow-200 text-yellow-800'
          }`}
        >
          {data.isCompleted ? 'Completed' : 'Pending'}
        </span>

        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default SingleTodo
