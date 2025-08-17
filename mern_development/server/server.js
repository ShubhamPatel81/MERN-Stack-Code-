require("dotenv").config();
const express = require("express");
const app = express();
const autoRoute = require("./router/router");
const dbs = require("../server/database/dbs");
const { connect } = require("mongoose");
app.use(express.json());
app.use("/", autoRoute);

const port = process.env.PORT || 9000;


dbs().then(() => {


    app.listen(port, () => {
        console.log(`Server is running on ${port}`);
    });
});