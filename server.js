const { Console } = require("console");
const http = require("http");
const server = http.createServer((req,res)=>{
// Console.log("Hello World ");
res.setHeader("Dummy", "DummyValue")
res.end("Server Ended")

})

server.listen(8080);