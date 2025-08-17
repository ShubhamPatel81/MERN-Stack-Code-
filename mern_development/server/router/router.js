const express = require("express");
const router = express.Router();
const autocontroller = require("../controller/controller");

router.route("/").get(autocontroller.home);

router.route("/regiseter").get(autocontroller.register)


module.exports = router;