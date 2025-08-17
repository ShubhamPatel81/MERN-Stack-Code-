const express = require("express");
const path = require("path");
const hbs = require("hbs");
const port = process.env.PORT || 5000;
const app = express();

require("./db/connection.");


// path 
const static_path = path.join(__dirname, "../public");
const templete_path = path.join(__dirname, "../templetes/views")
const partials_path = path.join(__dirname, "../templetes/partials")

app.use(express.static(static_path));
app.set("view engine", "hbs");
app.set("views", templete_path);
hbs.registerPartials(partials_path);

// routing 
app.get("/", (req, res) => {
    res.render("index");

})
app.get("/register", (req, res) => {
    res.render("regiseter");

})


// app.get("/", (req, res) => {
//     res.render("index", (err, html) => {
//         if (err) {
//             console.error(err);
//             res.status(500).send('Internal Server Error');
//         } else {
//             res.send(html);
//         }
//     });
// });

app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})