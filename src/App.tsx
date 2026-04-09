import type { JSX } from "react"
import NavBar from "./components/NavBar/NavBar"
import { Route, Routes } from "react-router-dom"
import HomePage from "./Pages/HomePage/HomePage"
import { AddBtn } from './components/addTodo/Button/Button'
import { Form } from "./components/addTodo/Form/Form"
import "flatpickr/dist/themes/material_blue.css"
import { DeleteMultiTodoBtn } from "./components/DeleteMulti/DeleteMulti"

function App(): JSX.Element {

  return (
    <>
      <NavBar />
      <AddBtn />
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
      <Form />
      <DeleteMultiTodoBtn />
    </>
  )
}

export default App
