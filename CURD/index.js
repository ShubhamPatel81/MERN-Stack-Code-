const mysql = require("mysql");
const express = require("express");
const app = express();



const connection = mysql.createConnection({
    host: 'localhosts',
    user: 'root',
    password: '',
    database: 'employeedb',
    port: 3306
})

connection.connect((err) => {
    if (err) { console.log("NOt Connected....") }
    else {
        console.log("Connected Successfully.........")
    }
})
