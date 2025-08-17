// @ts-nocheck
const mongoose = require("mongoose");
const URI = "mongodb://127.0.0.1:27017/students";
// const URI = process.env.MONGODB_URI;
// mongoose.connect(URI);

const connectdb = async () => {
    try {
        await mongoose.connect(URI);
        console.log("Connected successfully");

    } catch (error) {
        console.error("database connecction failed")
        process.exit(0);
    }
}
module.exports = connectdb;
// const URI = "mongodb+srv://juug22btech41658:<password>@cluster0.vhb8iks.mongodb.net/?retryWrites=true&w=majority";