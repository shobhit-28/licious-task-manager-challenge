import { useEffect, useState, type JSX } from "react"
import { todos } from "../../data/data.json"
import { TodoContext } from "./todoContextContainer"
import type { DefaultTodo, Props, SelectedObj, Todo } from "./contextType"

export const TodoContextHandler = ({ children }: Props): JSX.Element => {
    const getTodaysDate = (): string => {
        const date = new Date()

        return (
            date.getFullYear() +
            "-" +
            String(date.getMonth() + 1).padStart(2, "0") +
            "-" +
            String(date.getDate()).padStart(2, "0")
        )
    }

    const generateId = () => {
        const id = Date.now().toString(36) + Math.random().toString(36).substring(2, 8)
        return id
    }

    const currDateGenerator = () => {
        const date = new Date()
        const iso = date.toISOString()
        return iso
    }

    const defaultTodoData: DefaultTodo = {
        title: "",
        description: "",
        completed: false,
        priority: "medium",
        dueDate: getTodaysDate()
    }

    const tempObj: SelectedObj = {}
    for (let index = 0; index < todos.length; index++) {
        tempObj[todos[index].id] = false
    }

    const [todoData, setTodoData] = useState<Todo[]>(() => {
        try {
            const stored = localStorage.getItem("todos")
            return stored ? JSON.parse(stored) : todos
        } catch {
            return todos
        }
    })
    const [isAddTodoFormOpen, setIsAddTodoFormOpen] = useState<boolean>(false)
    const [currSelectedTodoForEditing, setCurrSelectedTodoForEditing] = useState<{
        value: DefaultTodo
        isEditing: boolean
    }>({
        value: defaultTodoData,
        isEditing: isAddTodoFormOpen
    })
    const [todoSelectedObj, setTodoSelectedObj] = useState<SelectedObj>(tempObj)
    const [isAnySelected, setIsAnySelected] = useState<boolean>(false)

    useEffect(() => {

    }, [])

    const markTodoAsDone = (todoArg: Todo): void => {
        const updatedTodo = { ...todoArg, completed: !todoArg.completed }
        setTodoData(todoData.map(todo => (todo.id === updatedTodo?.id ? updatedTodo : todo)))
    }

    const changeTodoDueDate = (todoArg: Todo, newDate: string): void => {
        if (newDate) {
            const updatedTodo = { ...todoArg, dueDate: newDate }
            setTodoData(todoData.map(todo => (todo.id === updatedTodo?.id ? updatedTodo : todo)))
        }
    }

    const addNewTodo = (todo: DefaultTodo): void => {
        setTodoData([
            ...todoData,
            { ...todo, id: generateId(), createdAt: currDateGenerator() }
        ])
        openCloseTodo()
    }

    const openCloseTodo = (): void => {
        console.log(isAddTodoFormOpen)
        setIsAddTodoFormOpen(!isAddTodoFormOpen)
        if (!isAddTodoFormOpen) {
            setCurrSelectedTodoForEditing({
                value: defaultTodoData,
                isEditing: isAddTodoFormOpen
            })
        }
    }

    const deleteTodo = (todoId: string) => setTodoData(todoData.filter(todo => todo.id !== todoId))

    const deleteMultiTodos = (): void => {
        const processedTodoData = {
            remainingTodos: [] as Todo[],
            selectedIds: [] as string[]
        }

        for (const todo of todoData) {
            if (todoSelectedObj[todo.id!]) {
                processedTodoData.selectedIds.push(todo.id!)
            } else {
                processedTodoData.remainingTodos.push(todo)
            }
        }

        setTodoData(processedTodoData.remainingTodos)
        setTodoSelectedObj(prev => {
            const updated = { ...prev }
            Object.keys(updated).forEach(id => {
                if (updated[Number(id)]) delete updated[Number(id)]
            })
            return updated
        })
        setIsAnySelected(false)
    }

    const openTodoEditor = (todo: Todo): void => {
        console.log(todo)
        setCurrSelectedTodoForEditing({ value: todo, isEditing: true })
        setIsAddTodoFormOpen(true)
    }

    const updateTodo = (updatedTodo: Todo): void => {
        setTodoData(
            todoData.map(todo => (todo.id === updatedTodo.id ? updatedTodo : todo))
        )
        openCloseTodo()
    }

    const selectTodo = (todoId: string): void => {
        setTodoSelectedObj(prev => {
            const updated = {
                ...prev,
                [todoId]: !prev?.[todoId]
            }

            setIsAnySelected(Object.values(updated).some(Boolean))

            return updated
        })
    }

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todoData))
    }, [todoData])

    return (
        <TodoContext.Provider
            value={{
                todoData,
                markTodoAsDone,
                changeTodoDueDate,
                isAddTodoFormOpen,
                openCloseTodo,
                addNewTodo,
                deleteTodo,
                openTodoEditor,
                currSelectedTodoForEditing,
                defaultTodoData,
                updateTodo,
                todoSelectedObj,
                selectTodo,
                isAnySelected,
                deleteMultiTodos
            }}
        >
            {children}
        </TodoContext.Provider>
    )
}