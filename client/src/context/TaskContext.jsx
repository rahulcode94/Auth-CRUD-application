import React, { createContext, useEffect } from 'react'
import { useState } from 'react'
import { crudBaseUrl } from '../../axiosInstance'
import {toast,Toaster} from "react-hot-toast";

export const TaskContext = createContext()



const TaskStore = ({ children }) => {

  const [tasks, setTask] = useState([])

  const getAllTask = async () => {
    const {data} = await crudBaseUrl.get('/alltask')
   console.log(data)
   setTask(data?.alltask)
  }

 

  
 const addTask = async (taskData) => {
   try {
     const {data} = await crudBaseUrl.post('/addtask', taskData);
     if(data?.success){
        toast.success(data?.message)
     }
    getAllTask()
   } catch (error) {
     console.error('Backend error details:', error.response?.data);
   }
 };
 

const deleteTask = async (id) => {
  try {
     const {data} = await crudBaseUrl.delete(`/delete/${id}`)
     if(data?.success){
      toast.success(data?.message)
     }
     getAllTask()
  } catch (error) {
     console.error('Backend error details:', error.response?.data);
  }
 
}

 

  
  const updateTask = async (id,update) => {
    const {data} = await crudBaseUrl.patch(`/update/${id}`,update)
    if(data?.success){
      toast.success(data?.message)
      getAllTask()
    }


    
  }



  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, updateTask, getAllTask }}>
      <Toaster/>
      {children}
    </TaskContext.Provider>
  )
}

export default TaskStore