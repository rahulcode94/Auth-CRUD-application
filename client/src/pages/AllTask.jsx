import React, { useContext,useEffect } from 'react'
import Home from './Home'
import { TaskContext } from '../context/TaskContext'
import Card from '../ui/Card'
import Navbar from '../component/Navbar'

const AllTask = () => {

 const {tasks,getAllTask} = useContext(TaskContext)

 useEffect(() => {
   getAllTask()
  }, [])
 
   
 

  return (
    <div>
      <Navbar/>

       <section className='grid grid-cols-3 gap-4 p-4'>
            {
                tasks?.map((val)=>(
                    <Card key={val._id} data={val}/>
                ))
            }
        </section>


    </div>
  )
}

export default AllTask