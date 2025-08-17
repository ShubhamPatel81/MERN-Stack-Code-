// setup the mongoose

const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/studentsapi");

const userSchema = new mongoose.Schema({
    userName: String,
    nickname: String,
    description: String,
    catagorise: {
        type: Array,
        default: []
    },
    dateCreate: {
        type: Date,
        default: Date.now()
    }
});
module.exports = mongoose.model("users", userSchema);
