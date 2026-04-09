import type { JSX } from "react"
import { useTaskCountHook } from "./Count"

export const TaskCount = (): JSX.Element => {
  const { total, pending, completed } = useTaskCountHook()

  return (
    <div className="flex gap-3 mb-4 flex-wrap sm:flex-col">
      <div className="px-3 py-1 rounded bg-gray-200 text-sm">
        Total: {total}
      </div>

      <div className="px-3 py-1 rounded bg-orange-100 text-sm">
        Pending: {pending}
      </div>

      <div className="px-3 py-1 rounded bg-green-200 text-sm">
        Completed: {completed}
      </div>
    </div>
  )
}