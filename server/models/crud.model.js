const mongoose = require("mongoose")

const crudSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    taskname: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: { type: String, enum: ["Pending", "In-Progress", "Completed"], default: "Pending" },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" }
},
    { timestamps: true }
)


const Crud = mongoose.model('crud', crudSchema)

module.exports = Crud
