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
    <nav className='flex bg-amber-300 justify-between items-center'>
      <div>
        <h2>Task Manager</h2>

      </div>
      <div>
        <Link to="/all-task" >All Task</Link>
        <Link to="/add-task" >Add Task</Link>
        <Button text='Logout' onClick={handleLogout}/>

      </div>
    </nav>
  )
}

export default Navbar