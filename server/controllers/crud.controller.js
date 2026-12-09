const Crud = require('../models/crud.model')


const handleAddTask = async (req, res) => {
    

    const { taskname, description, status, priority } = req.body

    try {
        if (!taskname || !description) {
            return res.status(400).json({ message: "All fields are required", success: false })
        }

        await Crud.create({ taskname, description, status, priority, user: req.user._id })

        res.status(201).json({ message: "task created", success: true })

    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}

const handleGetTask = async (req, res) => {

    try {
        const alltask = await Crud.find({ user: req.user._id })

        if (alltask) {
            return res.status(200).json({ alltask })
        }
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }


}

const handleDeleteTask = async (req, res) => {

    try {
        const deleteTask = await Crud.findByIdAndDelete({ _id: req.params.id, user: req.user._id })

        if (!deleteTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (deleteTask) {

            return res.status(200).json({ message: "Deleted successfully!" ,success:true})
        }
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}

const handleUpdateTask = async (req, res) => {
    const { taskname, description, status, priority } = req.body

    try {
        if (!taskname || !description) {
            return res.status(400).json({ message: "All fields are required", success: false })
        }

        const updateTask = await Crud.findByIdAndUpdate(
            { _id: req.params.id, user: req.user._id} ,
            { taskname, description, status, priority },
           { returnDocument: 'after' }
        )

        if (!updateTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ message: "Task Updated Successfully", success: true })

    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}




module.exports = { handleAddTask, handleGetTask, handleDeleteTask, handleUpdateTask }


