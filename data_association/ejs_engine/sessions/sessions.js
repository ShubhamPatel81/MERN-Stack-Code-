const express = require("express");
var router = express.Router;
const app = express()
const port = process.env.PORT || 3000;
const sessions = require("sessions");
const session = require("session");
app.use(router);

app.get("/", (req, res) => {
req.session.ban: true;
})


app.listen(port, () => {
    console.log(`Server is running on ${port}`)
})