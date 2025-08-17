const express = require("express");

const app = express();

app.get("/", (req,res)=>{
res.send("Hello , this is express");
})

app.get("/about", (req,res)=>{
    res.send("This is about section in Express")
})

app.listen(1234, ()=>{
    console.log("listining the port at 1234");
});


// The Callback function has 2 parameter , request(req) and response(res).
// The request object (req) represent HTTP request and 
// has property for the request query string , parameter . body , HTTP header , etc.

// Similarly rhe response object represent the HTTP response
// that the express app sends when it receives an HTTP requests 
