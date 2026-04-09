import type { JSX } from "react"
import NavBar from "./components/NavBar/NavBar"
import { Route, Routes } from "react-router-dom"
import HomePage from "./Pages/HomePage/HomePage"
import { AddBtn } from './components/addTodo/Button/Button'
import { Form } from "./components/addTodo/Form/Form"
// main.tsx or index.tsx
import "flatpickr/dist/flatpickr.min.css"
function App(): JSX.Element {

  return (
    <>
      <NavBar />
      <AddBtn />
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
      <Form />
    </>
  )
}

export default App
