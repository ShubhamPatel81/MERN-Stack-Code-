const e = require("express")
const express = require("express")
const mongoose = require("mongoose")
mongoose.connect('mongodb://127.0.0.1:27017/test')
    .then(() => console.log("Connected Successfully....."))
    .catch((err) => console.log(err));