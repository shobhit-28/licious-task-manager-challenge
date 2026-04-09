import { IoMdAdd } from "react-icons/io"
import { useTodoContext } from "../../../context/todoContextContainer"

export const AddBtn = (): import("react").JSX.Element => {
  const { openCloseTodo } = useTodoContext()

  return (
    <button
      className="z-40 fixed bottom-4 right-4 sm:right-3 sm:bottom-3 text-4xl sm:text-3xl bg-teal-950/90 hover:bg-teal-950 hover:text-teal-100 text-teal-100/80 rounded-full p-2 hover:scale-110 active:scale-95"
      onClick={openCloseTodo}
    >
      <IoMdAdd />
    </button>
  )
}