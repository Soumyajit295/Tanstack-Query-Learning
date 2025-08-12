export interface Todo{
    id: number,
    title: string,
    description: string,
    isCompleted: boolean
}

export type CreateTodo = Omit<Todo,"id">