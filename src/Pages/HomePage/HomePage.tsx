import { useState, type JSX } from "react"
import { useTodoContext } from "../../context/todoContextContainer"
import { TodoCard } from "../../components/TodoCard/TodoCard"
import { SearchBar } from "../../components/searchBar/SearchBar"

const HomePage = (): JSX.Element => {
    const { todoData } = useTodoContext()
    const [displayedTodos, setDisplayedTodos] = useState(todoData)


    console.log(todoData)

    return (
        <div className="page">
            <SearchBar onResults={setDisplayedTodos} />

            <div className='flex flex-wrap justify-start gap-3'>
                {displayedTodos.map((todo) => <TodoCard todo={todo} key={todo.id} />)}
            </div>
        </div>
    )
}

export default HomePage