const http = require("http");
const { type } = require("os");

const server = http.createServer((req,res)=>{
    // console.log(req.url);
    if(req.url == "/"){
        res.end("Hello, this is url_1");

    }else if(req.url == "/about"){
        res.end("This is about section ")
    }else if(req.url == "/contact"){
        res.end("Hello from the contact side");
    }else{
        res.writeHead(404 , {"content-type":"text/html"});
        res.end("<h1>404 error page is not defined</h1>");
    }
    res.end("End of the server");
});
server.listen(8908,"127.0.0.1",()=>{
    console.log("Listining on the port number 8908");
})