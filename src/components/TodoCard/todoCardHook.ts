import { useState } from "react"
import { useTodoContext } from "../../context/todoContextContainer"

type Todo = {
    id: string
    title: string
    description: string
    completed: boolean
    priority: "low" | "medium" | "high"
    dueDate: string
}

type PriorityKey = "low" | "medium" | "high"

type PriorityStyles = Record<
    PriorityKey,
    {
        badge: string
        dot: string
    }
>

export const TodoHook = (todo: Todo) => {
    const {
        markTodoAsDone,
        changeTodoDueDate,
        deleteTodo,
        openTodoEditor,
        todoSelectedObj,
        selectTodo,
        isAnySelected
    } = useTodoContext()

    const [isCalendarOpen, setIsCalendarOpen] = useState<boolean>(false)

    const isSelected: boolean = !!todoSelectedObj?.[todo.id]

    const priorityStyles: PriorityStyles = {
        high: {
            badge: "bg-red-300 text-red-700",
            dot: "bg-red-700"
        },
        medium: {
            badge: "bg-amber-300 text-amber-700",
            dot: "bg-amber-700"
        },
        low: {
            badge: "bg-green-300 text-green-700",
            dot: "bg-green-700"
        }
    }

    const processDate = (date: string): string => {
        const inputDate = new Date(date)
        const today = new Date()

        inputDate.setHours(0, 0, 0, 0)
        today.setHours(0, 0, 0, 0)

        const diffDays =
            (inputDate.getTime() - today.getTime()) /
            (24 * 60 * 60 * 1000)

        switch (diffDays) {
            case 0:
                return "Today"
            case -1:
                return "Yesterday"
            case 1:
                return "Tomorrow"
            default:
                return date
        }
    }

    const toggleTodo = (todoArg: Todo): void => {
        markTodoAsDone(todoArg)
    }

    const closeCalendar = (date: string): void => {
        changeTodoDueDate(todo, date)
        setIsCalendarOpen(false)
    }

    const deletetodo = (): void => {
        deleteTodo(todo.id)
    }

    const editTodo = (): void => {
        openTodoEditor(todo)
    }

    const selectTodoCard = (): void => {
        selectTodo(todo.id)
    }

    const conditionalSelection = (): void => {
        if (isAnySelected) selectTodoCard()
    }

    return {
        isCalendarOpen,
        setIsCalendarOpen,
        priorityStyles,
        processDate,
        toggleTodo,
        closeCalendar,
        deletetodo,
        editTodo,
        isSelected,
        selectTodoCard,
        conditionalSelection
    }
}