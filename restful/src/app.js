// const rout = require("Router");
const express = require("express");
require("./db/connection");
const port = process.env.PORT || 3010;
const app = express();
const Student = require("./models/student");
const studentRouter = require("./router/route")

app.use(express.json());
app.use(studentRouter);
// app.get("/", (req, res) => {
//     res.send("<h1>Hello ,WELCOME</h1>");
// })

// Create a new students
/*
// Using Promises::
app.post("/studentlogin", (req, res) => {
    console.log(req.body)
    const user = new Student(req.body);
    user.save().then(() => {
        res.status(201).send(user);
    }).catch((e) => {
        res.status(400).send(e)
    })

})*/
app.listen(port, () => {
    console.log(`connection is at port number ${port}`);
})
