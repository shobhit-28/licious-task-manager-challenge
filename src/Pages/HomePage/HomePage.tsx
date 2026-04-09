import { useState, type JSX } from "react"
import { useTodoContext } from "../../context/todoContextContainer"
import { TodoCard } from "../../components/TodoCard/TodoCard"
import { SearchBar } from "../../components/searchBar/SearchBar"
import { FilterBar } from "../../components/filter/FilterBar"
import { TaskCount } from "../../components/Count/Count.tsx"

const HomePage = (): JSX.Element => {
    const { todoData } = useTodoContext()
    const [displayedTodos, setDisplayedTodos] = useState(todoData)


    console.log(todoData)

    return (
        <div className="page w-full max-w-[1200px] mx-auto">
            <SearchBar onResults={setDisplayedTodos} />

            <div className="flex justify-between items-center gap-3 md:flex-col md:items-stretch">
                <FilterBar onResults={setDisplayedTodos} />
                <TaskCount />
            </div>

            <div className=' grid gap-4
                min_xl:grid-cols-4
                xl:grid-cols-3
                lg:grid-cols-2
                sm:grid-cols-1'>
                {displayedTodos.map((todo) => (
                    <TodoCard todo={todo} key={todo.id} />
                ))}
            </div>
        </div>
    )
}

export default HomePage