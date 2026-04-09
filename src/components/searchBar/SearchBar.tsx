import { useEffect, type JSX } from "react"
import { useSearchHook } from "./SearchBarHook"
import type { Todo } from "../../context/contextType"

type Props = {
  onResults: (todos: Todo[]) => void
}

export const SearchBar = ({ onResults }: Props): JSX.Element => {
  const { query, setQuery, filteredTodos } = useSearchHook()

  useEffect(() => {
    onResults(filteredTodos)
  }, [filteredTodos, onResults])

  return (
    <div className="w-full mb-4">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search tasks..."
        className="w-full p-3 sm:p-2 text-sm sm:text-xs rounded-md border border-gray-300 outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}