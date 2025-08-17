const express = require('express');
const send = require('send');
const app = express();
const path = require('path');
const port = process.env.PORT || 8000;
const hbs = require('hbs');

// path 
const static_path = path.join(__dirname, "../public");
const templete_path = path.join(__dirname, "../templetes/views")
const partials_path = path.join(__dirname, "../templetes/partials")
app.set('view engine', 'hbs');
app.set('views', templete_path);
app.use(express.static(static_path));
hbs.registerPartials(partials_path)


// routing 
app.get("/", (req, res) => {
    res.render('index');

})

app.get("/About", (req, res) => {
    res.render('about');
})

app.get("/weather", (req, res) => {
    res.render("weather");
})
app.get("*", (req, res) => {
    res.render("404_error", {
        errormsg: "Oops! page not found"
    });
})

app.listen(port, () => { console.log("Listining on the port 8000") })