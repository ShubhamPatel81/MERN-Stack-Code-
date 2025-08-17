// @ts-nocheck
const express = require("express")
const router = new express.Router();
const MensRanking = require("../model/mens")
router.post("/mens", async (req, res) => {
    try {

        const addingData = new MensRanking(req.body);
        console.log(req.body)
        const insertMen = addingData.save();
        res.status(201).send(insertMen)
    } catch (e) {
        res.status(400).send(e);
    }
})


// get the data 
router.get("/mens", async (req, res) => {
    try {
        const getMens = await MensRanking.find({});
        res.send(getMens);
    } catch (e) {
        res.status(400).send(e);
    }
})


//get requrest of single requrest
router.get("/mens:id", async (req, res) => {
    try {
        const _id = req.params.id;
        const getMen = await MensRanking.findById(_id).sort({ "ranking": 1 });
        res.send(getMen);
    } catch (e) {
        res.status(400).send(e);
    }
})

// update the data using patch method 
router.patch("/mens:id", async (req, res) => {
    try {
        const _id = req.params.id;
        const getMen = await MensRanking.findByIdAndUpdate(_id, req.body);
        res.send(getMen);
    } catch (e) {
        res.status(400).send(e);
    }
})


// delete the data 
router.delete("/mens:id", async (req, res) => {
    try {
        // const _id = req.params.id;
        const getMen = await MensRanking.findByIdAndDelete(req.params.id);
        res.send(getMen);
    } catch (e) {
        res.status(400).send(e);
    }
})

module.exports = router;