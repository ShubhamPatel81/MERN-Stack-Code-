const createError = require("http-errors");
const express = require("express");
const router = express.Router();
const app = express();
const port = process.env.PORT || 5000;
var bodyParser = require('body-parser');
app.use(router)
app.set("view engine", "ejs");
app.use(express.static("./public"))
router.get("/", (req, res) => {
    res.render("ejs");
})

app.use(function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err)
    }
    res.status(500)
    res.render('error', { error: err })
})

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`)
})