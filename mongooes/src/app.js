// const e = require("express")
// const e = require("express");
const validator = require("validator");
const e = require("express");
const express = require("express");
const mongoose = require("mongoose");
mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => console.log("Connected"))
    .catch((err) => console.log(err));

// Create Schema 
const playListSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    city: String,
    id: Number,
    email: {
        type: String,
        required: true,
        unique: true,
        validator(value) {
            if (!validator.isEmail(value)) {
                this new Error("Email is invalid ");
            }
        }
    },
    active: Boolean,
    date: {
        type: Date,
        default: Date.now
    }
})



// Creating Models 
// @ts-ignore/
const PlayList_1 = new mongoose.model("PlayList_1", playListSchema)


// insert data 
const createDocument = async () => {
    try {
        const newName = new PlayList_1({
            name: "Adarsh",
            id: 2,
            email: "adarsh@gmail.com",
            active: true,

        })
        const result = await newName.save();
        console.log(result);

    } catch (err) {
        console.log(err);
    }
}


createDocument();
/*
//get the document 
const getData = async () => {
    const result = await PlayList_1.find({ id: 1 }).select({ name: 1 });
    console.log(result);
}

// update document 
const updateDocument = async (_id) => {
    try {
        const result = await PlayList_1.updateOne({ _id }, { $set: { name: "Patel" } });
        console.log(result)
    }
    catch (err) {
        console.log(err);
    }
}
createDocument()
getData()
updateDocument("65454d3f9252a9f3ff7714cf");


*/

// Deleting the data 

const deleteDocument = async (_id) => {
    try {
        const result = await PlayList_1.deleteOne({ _id: _id });
        console.log(result)
    } catch (err) {
        console.log(err)
    }
}

deleteDocument("65454d3f9252a9f3ff7714cf");
