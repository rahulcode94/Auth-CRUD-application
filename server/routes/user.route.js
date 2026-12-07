const express = require("express")
const {handleRegister,handleLogin} = require("../controllers/user.controller")

const router = express()

router.post("/register",handleRegister)
router.post("/login",handleLogin)


module.exports = router