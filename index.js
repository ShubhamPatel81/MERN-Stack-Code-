console.log("hello worl")
// const fs = require('fs')
const fun = require("./second.js")
console.log(fun.sum(9, 1), fun.diff(9, 1))
const t1 = performance.now();


// import { sum, diff } from "./second.js";
// console.log(sum(9, 1), diff(9, 1))


// const txt = fs.readFileSync('demo.txt', 'utf-8')
// console.log(txt);
// fs.readFile('demo.txt', 'utf-8', (err, txt) => {
//     console.log(txt)
// })

const t2 = performance.now();
console.log(t2 - t1)




// Express
// const express = require('express');
// const server = express();
// server.listen(8080);
// 

// HTTP Server 
const http = require('http')
const fs = require('fs');
const index = fs.readFileSync('index.html', 'utf-8')
const server = http.createServer((req, res) => {

    console.log("server started ")
    res.setHeader("Dummy", 'DummyValue')
    // res.setHeader('Content-Type', 'application/json')
    res.end("<h1>server respond</h1>")
    res.end(index)
})

server.listen(8080)
