// @ts-nocheck
const mongoose = require("mongoose");
const validator = require("validator");

const studentschema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 3
    },
    email: {
        type: String,
        required: true,
        unique: [true, "Email is already present "],
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error("Invalid Email")
            }
        }
    },
    phone_num: {
        type: Number,
        minlength: 10,
        required: true,
        unique: true
    },
    address: {
        type: String,

    }
})

// Definging models 
// we have to create a new collection

const Student = new mongoose.model("Student", studentschema);

module.exports = Student;