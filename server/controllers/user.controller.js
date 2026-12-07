const User = require("../models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


async function handleRegister(req, res) {
    const { firstName, lastName, email, password } = req.body

    try {
        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ massage: "All fields are required", success: false })
        }

        const alreadyExist = await User.findOne({ email })

        if (alreadyExist) {
            return res.status(400).json({ massage: "User Already exists", success: false })
        }

        const salt = await bcrypt.genSalt(10)
        const hashpassword = await bcrypt.hash(password, salt)

        const user = await User.create({ firstName, lastName, email, password: hashpassword })

        if (user) {
            return res.status(201).json({ massage: "User Created Successfully", success: true ,Id:user?._id})
        }


    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }

}

async function handleLogin(req, res) {
    const {email, password } = req.body

    try {
        if (!email || !password) {
            return res.status(400).json({ massage: "All fields are required", success: false })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ massage: "User Not found", success: false })
        }

        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
            return res.status(400).json({ massage: "Invalid password", success: false })
        }

        const token = jwt.sign({Id:user?._id},process.env.SECRET,{expiresIn:'1d'})

        res.status(200).json({massage:"Login successfully" , success:true, token})

        

    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }


}



module.exports = { handleRegister , handleLogin}