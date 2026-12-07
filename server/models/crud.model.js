const mongoose = require("mongoose")

const crudSchema = new mongoose.Schema({
    taskname: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: { type: String, enum: ["pending", "in-progress", "completed"], default: "pending" },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" }
},
    { timestamps: true }
)


const Crud = mongoose.model('crud', crudSchema)

module.exports = Crud
