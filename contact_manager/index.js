const express = require("express");
const app = express();
app.use();
const port = 2222;

app.get('/', (req, res, next) => {
  res.sendFile();
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
})