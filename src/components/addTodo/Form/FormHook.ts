import { useEffect, useRef } from "react"
import { useForm, useWatch } from "react-hook-form"
import flatpickr from "flatpickr"
import { useTodoContext } from "../../../context/todoContextContainer"

export type Todo = {
    id?: string
    title: string
    description: string
    completed: boolean
    priority: "low" | "medium" | "high"
    dueDate: string
    createdAt?: string
}

export const AddTodoFormHook = () => {
    const {
        openCloseTodo,
        isAddTodoFormOpen,
        addNewTodo,
        defaultTodoData,
        currSelectedTodoForEditing,
        updateTodo
    } = useTodoContext()

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        control,
        reset
    } = useForm<Todo>({
        defaultValues: defaultTodoData
    })

    const onSubmit = (data: Todo): void => {
        if (currSelectedTodoForEditing?.isEditing) {
            updateTodo({
                ...data,
                id: currSelectedTodoForEditing.value.id!
            })
        } else {
            addNewTodo(data)
        }
    }

    const calendarRef = useRef<HTMLDivElement | null>(null)

    const dueDate = useWatch({
        control,
        name: "dueDate"
    })

    const priority = useWatch({
        control,
        name: "priority"
    })

    useEffect(() => {
        if (currSelectedTodoForEditing.isEditing) {
            reset(currSelectedTodoForEditing.value)
        } else {
            reset(defaultTodoData)
        }
    }, [
        currSelectedTodoForEditing.isEditing,
        currSelectedTodoForEditing.value,
        defaultTodoData,
        reset
    ])

    useEffect(() => {
        if (!isAddTodoFormOpen) {
            reset()
            return
        }

        const id = requestAnimationFrame(() => {
            if (!calendarRef.current) return

            flatpickr(calendarRef.current, {
                inline: true,
                monthSelectorType: "static",
                showMonths: 1,
                dateFormat: "Y-m-d",
                defaultDate: dueDate,
                onChange: (_, dateStr) => {
                    setValue("dueDate", dateStr, { shouldValidate: true })
                }
            })
        })

        return () => cancelAnimationFrame(id)
    }, [dueDate, isAddTodoFormOpen, reset, setValue])

    return {
        openCloseTodo,
        isAddTodoFormOpen,
        register,
        handleSubmit,
        setValue,
        onSubmit,
        priority,
        errors,
        calendarRef,
        currSelectedTodoForEditing
    }
}