import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../ui/Button'

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("userAuth");
    navigate("/login");
  };
  return (
    <nav className='flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 bg-slate-900 px-6 py-4 text-white'>
      <Link to="/all-task" className='text-xl font-bold'>Task<span className='text-cyan-300'>Flow</span></Link>
      <div className='flex items-center gap-3'>
        <Link to="/all-task" className='text-sm text-slate-300 hover:text-cyan-300'>All Tasks</Link>
        <Link to="/add-task" className='text-sm text-slate-300 hover:text-cyan-300'>Add Task</Link>
        <Button text='Logout' onClick={handleLogout}/>
      </div>
    </nav>
  )
}

export default Navbar
