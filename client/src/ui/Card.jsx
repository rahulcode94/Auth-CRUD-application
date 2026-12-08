import React, { useContext } from 'react'
import Button from './Button'
import { TaskContext } from '../context/TaskContext'
import { useNavigate } from 'react-router-dom'

const Card = ({data}) => {
 const {deleteTask} = useContext(TaskContext)
 const navigate = useNavigate()

function handleDelete(){
 
deleteTask(data._id)
  }
  return (
    <div>
      
      <h3>{data.taskname}</h3>
      <p>{data.description}</p>
      <div>{data.status}</div>
      <div>{data.priority}</div>
      <Button text="Delete" onClick={handleDelete}/>
      <Button text="Edit task" onClick={()=> navigate("/edit-task", {state : data})}/>

    </div>
  )
}

export default Card