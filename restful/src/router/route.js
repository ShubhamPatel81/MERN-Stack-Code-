// @ts-nocheck
const express = require("express");
const router = new express.Router();
const Student = require("../models/student");

router.post("/studentlogin", async (req, res) => {
    try {
        const user = new Student(req.body);
        const data = await user.save();
        res.status(210).send(data);

    } catch (e) { res.status(400).send(e); }

})

// Read the data of the register Students
router.get("studentlogin", async (req, res) => {
    try {

        const data = await Student.find();
        res.send(data)

    } catch (e) {
        res.send(e);
    }
})

// get the individual ststus data using id 
router.get("/studentlogin/:id", async (req, res) => {
    try {
        const _id = req.params.id;
        // console.log(_id)
        res.send(req.params)
    } catch (e) {
        res.send(e);
    }
})


// Update the data 
router.patch("/studentlogin/:id", async (req, res) => {
    try {
        const _id = req.params.id;
        const UpdateStudent = await Student.findByIdAndUpdate(_id, req.body, { new: true });
        res.send(UpdateStudent);
    } catch (e) {
        res.status(404).send(e);
    }
})

module.exports = router;