import type { CreateTodo, Todo } from "../types/todoInterface"

const baseUrl = `http://localhost:3000/todos`

export async function getTodos(): Promise<Todo[]>{
    const res = await fetch(baseUrl)
    if(!res.ok) throw new Error("Failed to fetch todos")
    return res.json()
}

export async function getSingleTodo(id: number | string): Promise<Todo>{
    const res = await fetch(`${baseUrl}/${id}`)
    if(!res.ok) throw new Error("Failed to fetch todo")
    return res.json()
}

export async function createTodo(todo: Partial<Todo>): Promise<CreateTodo>{
    const res = await fetch(baseUrl,{
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo),
    })
    if(!res.ok) throw new Error("Failed to create new todo")
    return res.json()
}

export async function updateTodo(id: number, todo: Partial<Todo>): Promise<Todo> {
  const res = await fetch(`${baseUrl}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });

  if (!res.ok) {
    throw new Error("Failed to update todo");
  }

  return res.json();
}

export async function deleteTodo(id: number): Promise<void>{
    const res = await fetch(`${baseUrl}/${id}`,{
        method: "DELETE",
    })
    if(!res.ok) throw new Error("Failed to delete todo")
}