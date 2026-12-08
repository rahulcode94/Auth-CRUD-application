import React, { useContext } from 'react'
import Home from './Home'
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
        <div>
            <Navbar/>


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

                <Button type="submit" text="edit task" />
            </form>

        </div>
    )
}

export default EditTask