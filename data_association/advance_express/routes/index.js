const express = require("express");
var router = express.Router();
const userModel = require("./user")
router.get("/", (req, res) => {
    res.render('index')
})
/*

router.get("/login", (req, res) => {
    // agar login ho jaye to login page ke baad profile page dikha do
    // agar na ho to fir, mujhe iss rout se kisi aur route le jao jaise ki //error aur waha pe dikho failed 
    // flash message aapko ye allow kerte hai ki is route me bane huve data ko dusere route me use kr sakate ho

});
router.get("/failed", (req, res) => {
    req.flash("naam", "data");
    res.send("bangya")
});
router.get("/checked", (req, res) => {
    req.flash("naam");
    res.send("check it on backend terminal")
});
*/

// mongoose part 
router.get("create", async (req, res) => {
    // @ts-ignore
    const userData = await userModel.create({
        userName: "shubham",
        nickname: "shubh",
        description: "studying js , nodejs",
        catagorise: ['js', 'react', 'node', 'express'],

    });
    res.send(userData);
})

router.get("/find", async (req, res) => {

    // ^ --> start aaisa ho in regex
    // $ --> end aaisa ho in regex
    const regex = new RegExp("^anyname$", 'i')
    // let user = await userModel.find({ userName: regex })

    // / find by date 
    // @ts-ignore
    const date1 = Date('2023-11-12');
    // @ts-ignore
    const date2 = Date('2023-11-13');
    let user = await userModel.find({ datecreated: { $gte: date1, $lte: date2 } })
    res.send(user);
})
module.exports = router;
