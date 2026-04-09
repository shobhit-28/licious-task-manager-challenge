import type { ReactNode } from "react"

export type Todo = {
    id?: string
    title: string
    description: string
    completed: boolean
    priority: "low" | "medium" | "high"
    dueDate: string
    createdAt?: string
}

export type SelectedObj = {
    [key: string]: boolean
}

export type Props = {
    children: ReactNode
}

export type TodoContextType = {
    todoData: Todo[]
    markTodoAsDone: (todo: Todo) => void
    changeTodoDueDate: (todo: Todo, newDate: string) => void
    isAddTodoFormOpen: boolean
    openCloseTodo: () => void
    addNewTodo: (todo: Todo) => void
    deleteTodo: (todoId: string) => void
    openTodoEditor: (todo: Todo) => void
    currSelectedTodoForEditing: {
        value: Todo
        isEditing: boolean
    }
    defaultTodoData: Todo
    updateTodo: (todo: Todo) => void
    todoSelectedObj: { [key: number]: boolean }
    selectTodo: (todoId: string) => void
    isAnySelected: boolean
    deleteMultiTodos: () => void
}