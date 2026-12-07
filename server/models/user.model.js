const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

    firstName: {
        type: String,
        require: true,
    },
    lastName: {
        type: String,
        require: true,
    },
    email: {
        type: String,
        require: true,
        unique: true,
        trim: true,
        validate: (value) => value.length > 0,
    },
    password: {
        type: String,
        require: true,
        trim: true,
        validate: (value) => value.length > 0,
    }
},
    { timestamps: true }

)

const User = mongoose.model("user", userSchema)

module.exports = User