const express = require('express');
const app = express();
const port = 4000;
const path = require("path");

// console.log(path.join(__dirname + "/index.html"))

app.get('/hello:name', (req, res) => {
    // res.send({ message: 'Hello World!' });
    res.send("Hello , this is experss home page"+ req.params.name);
});
app.get('/about', (req,res) =>{
    res.sendFile(path.join(__dirname ,'index.html'));
})
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));