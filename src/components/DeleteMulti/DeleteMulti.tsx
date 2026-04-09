import { MdDeleteForever } from "react-icons/md"
import { useTodoContext } from "../../context/todoContextContainer"
import type { JSX } from "react"

export const DeleteMultiTodoBtn = (): JSX.Element | null => {
    const { deleteMultiTodos, isAnySelected } = useTodoContext()

    if (!isAnySelected) return null

    return (
        <div>
            <button
                className="z-40 fixed bottom-4 right-20 sm:right-16 sm:bottom-3 text-4xl sm:text-3xl bg-red-600/90 hover:bg-red-700 text-white rounded-full p-3 shadow-lg shadow-red-900/40 hover:scale-110 active:scale-95"
                onClick={deleteMultiTodos}
            >
                <MdDeleteForever />
            </button>
        </div>
    )
}