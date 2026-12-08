import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import AddTask from './pages/AddTask'
import AllTask from './pages/AllTask'
import EditTask from './pages/EditTask'
import ProtectedRoute from './pages/ProtectedRoute'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/login' element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path='/add-task' element={<AddTask />} />
          <Route path='/all-task' element={<AllTask />} />
          <Route path='/edit-task' element={<EditTask />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App