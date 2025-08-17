const path = require("path");
// const e = require("express");
const express = require("express");
const app = express();

 
const port = 9000;
// const path = 

// console.log(path.join(__dirname,"../quotes"));

const paths = path.join(__dirname,"../quotes");

app.use(express.static(paths))
app.get("/", (req, res) => {
    res.send("This is server side");

})

app.listen(port, ()=>{
    console.log(`Server running on ${port}`);
})