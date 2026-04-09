import { createContext } from "react";
import { useContext } from "react"
import type { TodoContextType } from "./contextType";

export const TodoContext = createContext<TodoContextType | null>(null);


export const useTodoContext = () => {
    const context = useContext(TodoContext)

    if (!context) {
        throw new Error("useTodoContext must be used within TodoContextHandler")
    }

    return context
}