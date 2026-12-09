const jwt = require("jsonwebtoken")
const User = require("../models/user.model")

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    try {
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Invalid token", success: false })
        }

        const token = authHeader.split(" ")[1]

        const verifiedToken = jwt.verify(token, process.env.SECRET)

        if (!verifiedToken) {
            return res
                .status(401)
                .json({ message: "Invalid token !", success: false });
        }

        const user = await User.findOne({ _id: verifiedToken.Id }).select("-password")

        if (!user) {
      return res
        .status(401)
        .json({ message: "Not a vlid user!", success: false });
    }


        // console.log(user)
        req.user = user

        next()

    } catch (error) {
        return res.status(500).json({ message: error.message, success: false })
    }
}

module.exports = authMiddleware