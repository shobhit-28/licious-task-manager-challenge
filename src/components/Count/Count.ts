import { useMemo } from "react"
import { useTodoContext } from "../../context/todoContextContainer"

export const useTaskCountHook = () => {
  const { todoData } = useTodoContext()

  const counts = useMemo(() => {
    let total = todoData.length
    let completed = 0

    for (const todo of todoData) {
      if (todo.completed) completed++
    }

    const pending = total - completed

    return {
      total,
      completed,
      pending
    }
  }, [todoData])

  return counts
}