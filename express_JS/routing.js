// www.youtube.com - Welcome to youtube.com
// /about - Welcome to about section on Youtube
// /contact - Welcome to contact section on Youtube
// /temp - Welcome to temp section on Youtube

const express = require("express");
const app = express();

app.get("/", (req,res) =>{
    res.write("<h1>www.youtube.com - Welcome to youtube.com</h1>");
    res.write("<h1>www.youtube.com - Welcome to youtube.com</h1>");
    res.send();
})

app.get("/about", (req,res)=>{
    res.send("/about - Welcome to about section on Youtube");

})
app.get("/contact", (req, res)=>{
    res.send('/contact - Welcome to contact section on Youtube');

})
// app.get("/temp", (req,res)=>{
//     res.send('/temp - Welcome to temp section on Youtube');
// })
app.get("/temp", (req,res)=>{
    res.send([
        {
            id :1,
            name:"Shubham",
            college:"Jain University"
        },
        {
            id :1,
            name:"Shubham",
            college:"Jain University"
        },
        {
            id :1,
            name:"Shubham",
            college:"Jain University"
        }
    ]);
    //  What is difference when write res.JSON() or res.send() while passing the json file .
})
app.listen(8000, ()=>{
    console.log('Server is running at port 8000')
});