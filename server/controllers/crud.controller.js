const Crud = require('../models/crud.model')


const handleAddTask = async (req, res) => {
    console.log("i am from crud ",req.user)

    const { taskname, description, status, priority } = req.body

    try {
        if (!taskname || !description) {
            return res.status(400).json({ massage: "All fields are required", success: false })
        }

        await Crud.create({ taskname, description, status, priority })

        res.status(201).json({ message: "task created", success: true })

    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}

const handleGetTask = async (req, res) => {

    try {
        const alltask = await Crud.find({})

        if (alltask) {
            return res.status(200).json({ alltask })
        }
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }


}

const handleDeleteTask = async (req, res) => {

    try {
        const deleteTask = await Crud.findByIdAndDelete(req.params.id)

        if (!deleteTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        if (deleteTask) {

            return res.status(200).json({ massage: "Deleted successfully!" })
        }
    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}

const handleUpdateTask = async (req, res) => {
    const { taskname, description, status, priority } = req.body

    try {
        if (!taskname || !description) {
            return res.status(400).json({ massage: "All fields are required", success: false })
        }

        const updateTask = await Crud.findByIdAndUpdate(
            req.params.id,
            { taskname, description, status, priority },
            { new: true }
        )

        if (!updateTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ message: "task updated successfully", success: true })

    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}




module.exports = { handleAddTask, handleGetTask, handleDeleteTask, handleUpdateTask }


