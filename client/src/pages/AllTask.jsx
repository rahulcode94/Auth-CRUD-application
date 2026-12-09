import React, { useContext,useEffect } from 'react'
import { TaskContext } from '../context/TaskContext'
import Card from '../ui/Card'
import Navbar from '../component/Navbar'

const AllTask = () => {

 const {tasks,getAllTask} = useContext(TaskContext)

 useEffect(() => {
   getAllTask()
  }, [])
 
   
 

  return (
    <main className='min-h-screen bg-slate-950 text-white'>
      <Navbar/>

       <section className='mx-auto grid max-w-6xl grid-cols-1 gap-4 px-6 py-8 sm:grid-cols-2 lg:grid-cols-3'>
            {
                tasks?.map((val)=>(
                    <Card key={val._id} data={val}/>
                ))
            }
            {tasks?.length === 0 && <p className='text-slate-400'>No tasks yet. Add your first task to get started.</p>}
        </section>


    </main>
  )
}

export default AllTask
