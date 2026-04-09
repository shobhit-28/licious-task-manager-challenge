import { useEffect, type JSX } from "react"
import { useTodoFilterHook } from "./FilterBarHook"

type Props = {
  onResults: (todos: any[]) => void
}

export const FilterBar = ({ onResults }: Props): JSX.Element => {
  const {
    status,
    setStatus,
    priority,
    setPriority,
    filteredTodos
  } = useTodoFilterHook()

  useEffect(() => {
    onResults(filteredTodos)
  }, [filteredTodos, onResults])

  return (
    <div className="flex gap-3 mb-4 flex-wrap sm:flex-col">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as any)}
        className="p-2 border rounded w-auto sm:w-full"
      >
        <option value="all">All Tasks</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as any)}
        className="p-2 border rounded w-auto sm:w-full"
      >
        <option value="all">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  )
}