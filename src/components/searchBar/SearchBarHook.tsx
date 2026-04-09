import { useEffect, useMemo, useState } from "react"
import { useTodoContext } from "../../context/todoContextContainer"

export const useSearchHook = () => {
  const { todoData } = useTodoContext()

  const [query, setQuery] = useState<string>("")
  const [debouncedQuery, setDebouncedQuery] = useState<string>("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query)
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  const filteredTodos = useMemo(() => {
    const lower = debouncedQuery.toLowerCase()

    return todoData.filter(todo =>
      todo.title.toLowerCase().includes(lower) ||
      todo.description.toLowerCase().includes(lower)
    )
  }, [debouncedQuery, todoData])

  return {
    query,
    setQuery,
    filteredTodos
  }
}