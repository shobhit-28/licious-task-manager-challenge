import type { JSX } from "react"
import { useTodoContext } from "../../context/todoContextContainer"

const HomePage = (): JSX.Element => {
    const { todoData } = useTodoContext()

    console.log(todoData)

    return (
        <div className="page">
            <div className='flex flex-wrap justify-start gap-3'>
                Home Page
            </div>
        </div>
    )
}

export default HomePage