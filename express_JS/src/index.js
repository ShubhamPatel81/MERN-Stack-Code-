const express = require("express");
const index = express();
const path = require("path");
const hbs = require("hbs");

// console.log(path.join(__dirname, '../public'));

// relative path and absolute path 
// console.log(__dirname);

const  staticPath = path.join(__dirname, '../public');
const  templetePath = path.join(__dirname,"../templete");
const  partialsPath = path.join(__dirname,"../templete/partials");

// To set the view engine
index.set("view engine", "hbs");
index.set("views", templetePath);
hbs.registerPartials(partialsPath);

// index.use(function(req,res,next){
//     console.log("Hello from middleware");
//     next();  
// })

// //builting middleware 
index.use(express.static(staticPath));


//Templete engine route 
index.get("/", (req,res)=>{
    res.render("index",{
        // list_dynamic_change:"Shubham",
        header:"Shubham "
    });
 
})
index.get("/About",(req,res)=>{
    res.render('about');
})
index.get('/', (req,res)=>{
    res.send('Sending HTML file');
})

index.get("*", (req,res)=>{
res.render("404",{
    errorcomment :"Page couldn'd be found",
});

})
index.listen(4000, ()=>{
    console.log("Server is listining at port 4000")
});