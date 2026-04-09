import { useEffect, useState, type JSX } from "react"
import { useTodoContext } from "../../context/todoContextContainer"
import { TodoCard } from "../../components/TodoCard/TodoCard"
import { SearchBar } from "../../components/searchBar/SearchBar"
import { FilterBar } from "../../components/filter/FilterBar"
import { TaskCount } from "../../components/Count/Count.tsx"
import type { Todo } from "../../context/contextType.ts"
import { BsGrid3X3Gap, BsList } from "react-icons/bs"

const HomePage = (): JSX.Element => {
    const { todoData } = useTodoContext()
    const [displayedTodos, setDisplayedTodos] = useState<Todo[]>(todoData)
    const [view, setView] = useState<"grid" | "list">(() => {
        const saved = localStorage.getItem("todo-view")
        return saved === "list" ? "list" : "grid"
    })

    useEffect(() => {
        localStorage.setItem("todo-view", view)
    }, [view])

    return (
        <div className="page w-full max-w-[1200px] mx-auto">
            <SearchBar onResults={setDisplayedTodos} />

            <div className="flex justify-between items-center gap-3 md:flex-col md:items-stretch">
                <FilterBar onResults={setDisplayedTodos} />
                <TaskCount />
            </div>

            <div className="flex justify-start mb-4">
                <div className="flex bg-gray-200 rounded-lg p-1 shadow-inner">
                    <button
                        onClick={() => setView("grid")}
                        className={`flex items-center gap-1 px-3 py-1 text-sm rounded-md transition-all
                        ${view === "grid"
                                ? "bg-white shadow text-black"
                                : "text-gray-600 hover:text-black"
                            }`}
                    >
                        <BsGrid3X3Gap />
                        Grid
                    </button>

                    <button
                        onClick={() => setView("list")}
                        className={`flex items-center gap-1 px-3 py-1 text-sm rounded-md transition-all
                        ${view === "list"
                                ? "bg-white shadow text-black"
                                : "text-gray-600 hover:text-black"
                            }`}
                    >
                        <BsList />
                        List
                    </button>
                </div>
            </div>

            <div className={`grid gap-4
                ${view === 'list' ? 'grid-cols-1' : "min_xl:grid-cols-4 xl:grid-cols-3 lg:grid-cols-2 sm:grid-cols-1"
                }`}>
                {displayedTodos.map((todo) => (
                    <TodoCard todo={todo} key={todo.id} />
                ))}
            </div>
        </div>
    )
}

export default HomePage