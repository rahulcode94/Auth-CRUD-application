import React, { useContext } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { useForm } from 'react-hook-form'
import { TaskContext } from '../context/TaskContext'
import { useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../component/Navbar'

const EditTask = () => {
    const { state } = useLocation()
    const { handleSubmit, register } = useForm({ defaultValues: state })

    const { updateTask } = useContext(TaskContext)

    const navigate = useNavigate()

    function handleData(data) {
        updateTask(state._id, data)
      
        navigate("/all-task")
    }
    return (
        <main className='min-h-screen bg-slate-950 text-white'>
            <Navbar/>

            <section className='mx-auto w-full max-w-xl px-6 py-10'>
            <h1 className='mb-6 text-3xl font-bold'>Edit task</h1>
            <form className='space-y-4 rounded-2xl border border-slate-800 bg-slate-900 p-6' onSubmit={handleSubmit(handleData)}>
                <div>
                    <label className='text-sm font-medium text-slate-200'>Task name</label>
                    <Input type="text" placeholder="Enter Task name" lable="taskname" register={register} />
                </div>

                <div>
                    <label className='text-sm font-medium text-slate-200'>Task description</label>
                    <Input type="text" placeholder="Enter Task description" lable="description" register={register} />
                </div>

                <label className='block text-sm font-medium text-slate-200'>Task status</label>
                <select className='mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:outline-2 focus:outline-cyan-300' {...register("status")} >
                    <option>In-Progress</option>
                    <option>Pending</option>
                    <option>Completed</option>
                </select>
                <label className='block text-sm font-medium text-slate-200'>Task priority</label>
                <select className='mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:outline-2 focus:outline-cyan-300' {...register("priority")}>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>
                <Button type="submit" text="edit task" />
            </form>
            </section>
        </main>
    )
}

export default EditTask
