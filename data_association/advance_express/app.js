const express = require("express");
const session = require("session");
const expressSession = require("express-session");
const path = require("path");
const flash = require("connect-flash");
const ejs = require("ejs");
const app = express();
const port = process.env.PORT || 3000;
require("./routes/index")
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(expressSession({
    resave: false,
    saveUninitialized: false,
    secret: "hello"
}))

app.use(flash());


app.use(express.json())


app.listen(port, () => {
    console.log(`Server is running on ${port}`)
})