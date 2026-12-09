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
    <article className='flex flex-col gap-3 rounded-xl border border-slate-800 bg-slate-900 p-5 text-white'>
      <h3 className='text-lg font-semibold'>{data.taskname}</h3>
      <p className='text-sm text-slate-400'>{data.description}</p>
      <div className='flex flex-wrap gap-2 text-xs'>
        <span className='rounded-full bg-slate-800 px-3 py-1 text-cyan-300'>{data.status}</span>
        <span className='rounded-full bg-slate-800 px-3 py-1 text-slate-300'>{data.priority} priority</span>
      </div>
      <div className='mt-2 flex gap-2'>
        <Button text="Delete" onClick={handleDelete}/>
        <Button text="Edit task" onClick={()=> navigate("/edit-task", {state : data})}/>
      </div>

    </article>
  )
}

export default Card
