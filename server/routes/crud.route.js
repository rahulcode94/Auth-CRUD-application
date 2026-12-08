const express = require("express")
const {handleAddTask,handleGetTask,handleDeleteTask,handleUpdateTask} = require("../controllers/crud.controller")
const authMiddleware = require("../middleware/authMiddleware")

const router = express()

router.post("/addtask",authMiddleware, handleAddTask)
router.get("/alltask",authMiddleware, handleGetTask)
router.delete("/delete/:id",authMiddleware,handleDeleteTask)
router.patch("/update/:id",authMiddleware,handleUpdateTask)


module.exports = router