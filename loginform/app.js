const express = require("express");
const path = require("path");
const port = process.env.PORT || 2000;
const app = express();
require("./db/connection")

// const static_path = path.join(__dirname, "../templetes")
// app.use(express.static(static_path));
const templet_path = path.join(__dirname, "../templete/views");
console.log(templet_path)
app.set("view engine", "hbs");
app.set("views", templet_path);

app.get("/", (req, res) => {
    res.render("index");
})

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
})