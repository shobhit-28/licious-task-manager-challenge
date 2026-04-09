import { useEffect, useMemo, useState } from "react"
import { useTodoContext } from "../../context/todoContextContainer"

type StatusFilter = "all" | "pending" | "completed"
type PriorityFilter = "all" | "low" | "medium" | "high"

export const useTodoFilterHook = () => {
  const { todoData } = useTodoContext()

  const [query, setQuery] = useState("")
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [status, setStatus] = useState<StatusFilter>("all")
  const [priority, setPriority] = useState<PriorityFilter>("all")

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  const filteredTodos = useMemo(() => {
    const lower = debouncedQuery.toLowerCase()

    return todoData.filter(todo => {
      const searchMatch =
        todo.title.toLowerCase().includes(lower) ||
        todo.description.toLowerCase().includes(lower)

      const statusMatch =
        status === "all" ||
        (status === "completed" && todo.completed) ||
        (status === "pending" && !todo.completed)

      const priorityMatch =
        priority === "all" || todo.priority === priority

      return searchMatch && statusMatch && priorityMatch
    })
  }, [debouncedQuery, status, priority, todoData])

  return {
    query,
    setQuery,
    status,
    setStatus,
    priority,
    setPriority,
    filteredTodos
  }
}