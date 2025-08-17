const express = require("express");
require("../src/db/connest");
const MensRanking = require("../src/model/mens");
const router = require("./routers/mmen");

const app = express();
const port = process.env.PORT || 5000;
app.use(express.json())
app.use(router);
app.listen(port, () => {
    console.log(`Listening on the port ${port}`);
})
