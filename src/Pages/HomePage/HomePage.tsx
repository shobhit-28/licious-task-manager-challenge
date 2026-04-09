import type { JSX } from "react"
import { useTodoContext } from "../../context/todoContextContainer"
import { TodoCard } from "../../components/TodoCard/TodoCard"

const HomePage = (): JSX.Element => {
    const { todoData } = useTodoContext()

    console.log(todoData)

    return (
        <div className="page">
            <div className='flex flex-wrap justify-start gap-3'>
                {todoData.map((todo) => <TodoCard todo={todo} key={todo.id} />)}
            </div>
        </div>
    )
}

export default HomePage