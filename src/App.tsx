import type { JSX } from "react"
import NavBar from "./components/NavBar/NavBar"
import { Route, Routes } from "react-router-dom"
import HomePage from "./Pages/HomePage/HomePage"

function App(): JSX.Element {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />} />
      </Routes>
    </>
  )
}

export default App
