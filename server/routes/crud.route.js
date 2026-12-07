const express = require("express")
const {handleAddTask,handleGetTask,handleDeleteTask,handleUpdateTask} = require("../controllers/crud.controller")
const authMiddleware = require("../middleware/authMiddleware")

const router = express()

router.post("/addtask",authMiddleware,handleAddTask)
router.get("/alltask",handleGetTask)
router.delete("/delete/:id",handleDeleteTask)
router.patch("/update/:id",handleUpdateTask)


module.exports = router