const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/login_page")
    .then(() => {
        console.log("Connection Successfully");

    }).catch((e) => {
        console.log("connection error");
    })