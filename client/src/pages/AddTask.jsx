import React, { useContext } from 'react'
import Input from '../ui/Input'
import { useForm } from 'react-hook-form'
import Button from '../ui/Button'
import { TaskContext } from '../context/TaskContext'
import { useNavigate } from 'react-router-dom'
import Navbar from '../component/Navbar'

const AddTask = () => {
    const { handleSubmit, register } = useForm()

    const { addTask } = useContext(TaskContext)

    const navigate = useNavigate()


    function handleData(data) {
        addTask(data)
       
        navigate("/all-task")

    }
    return (
        <div>
            <Navbar/>
            <h1>Add task</h1>

            <form onSubmit={handleSubmit(handleData)}>
                <div>
                    <label>Enter Task name</label>
                    <Input type="text" placeholder="Enter Task name" lable="taskname" register={register} />
                </div>

                <div>
                    <label>Enter Task Description</label>
                    <Input type="text" placeholder="Enter Task description" lable="description" register={register} />
                </div>

                <label>Task Status</label>
                <select {...register("status")} >
                    <option>In-Progress</option>
                    <option>Pending</option>
                    <option>Completed</option>
                </select>
                <br />

                <label>Task Priority</label>
                <select {...register("priority")}>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>
                <br />

                <Button type="submit" text="Add Task" />
            </form>
        </div>
    )
}

export default AddTask