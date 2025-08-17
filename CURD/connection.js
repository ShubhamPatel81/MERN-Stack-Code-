const mysql = require("mysql");
const express = require("express");

const app = express()

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "employeedb"

})
db.connect(function (err) {
    if (err) {
        console.log("not connected.......");
        return;
    } else {
        console.log("Connected.....")
    }
})
db.query('select * from dataa', function (error, result, fields) {
    if (error)
        throw error;
    result.forEach(result => {
        console.log(result);
    });
})