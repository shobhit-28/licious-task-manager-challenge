import type { JSX } from "react"
import { NavLink } from "react-router-dom"

const NavBar = (): JSX.Element => {
    return (
        <div className='w-full h-[4rem] bg-slate-200/60 fixed flex justify-between items-center px-5 py-2 box-border text-slate-800 z-10'>
            <div className="text-3xl font-medium cursive">
                Task Manager
            </div>
            <div className="">
                <NavLink to='/'>Home</NavLink>
            </div>
        </div>
    )
}

export default NavBar