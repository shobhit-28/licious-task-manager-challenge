import type { JSX } from "react"
import NavBar from "./components/NavBar/NavBar"
import { Route, Routes } from "react-router-dom"
import HomePage from "./Pages/HomePage/HomePage"
import { AddBtn } from './components/addTodo/Button/Button'

function App(): JSX.Element {

  return (
    <>
      <NavBar />
      <AddBtn />
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
    </>
  )
}

export default App
